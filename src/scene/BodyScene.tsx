import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { SystemId } from '../types/clinical'
import { ORGANS, organFromMeshName, organById } from './organCatalog'

const HOME_T: [number, number, number] = [0, 0.6, 0]
const HOME_P: [number, number, number] = [0, 0.8, 4.6]
export const GLB_URL = `${import.meta.env.BASE_URL}models/body.glb`

export interface SceneProps {
  selectedId: string | null
  hoveredId: string | null
  system: SystemId | 'all'
  skinOpacity: number
  resetKey: number
  onSelect: (id: string) => void
  onHover: (id: string | null) => void
}

function organStyle(id: string, p: SceneProps) {
  const meta = organById(id)
  const inSystem = p.system === 'all' || meta?.system === p.system
  const active = p.selectedId === id || p.hoveredId === id
  return { opacity: inSystem ? 1 : 0.12, emissiveIntensity: active ? (p.selectedId === id ? 0.9 : 0.55) : 0, dim: !inSystem }
}

function CameraRig({ focus, resetKey }: { focus: THREE.Vector3Tuple | null; resetKey: number }) {
  const controls = useThree(s => s.controls) as unknown as THREE.EventDispatcher & { target: THREE.Vector3; update: () => void } | null
  const camera = useThree(s => s.camera)
  const goalT = useRef(new THREE.Vector3(...HOME_T))
  const goalP = useRef(new THREE.Vector3(...HOME_P))
  const running = useRef(false)

  useEffect(() => {
    if (focus) { goalT.current.set(...focus); goalP.current.set(focus[0], focus[1] + 0.05, focus[2] + 1.1) }
    else { goalT.current.set(...HOME_T); goalP.current.set(...HOME_P) }
    running.current = true
  }, [focus, resetKey])

  useEffect(() => {
    if (!controls) return
    const stop = () => { running.current = false }
    controls.addEventListener('start' as never, stop)
    return () => controls.removeEventListener('start' as never, stop)
  }, [controls])

  useFrame((_, dt) => {
    if (!running.current || !controls) return
    const k = 1 - Math.exp(-5 * dt)
    camera.position.lerp(goalP.current, k)
    controls.target.lerp(goalT.current, k)
    controls.update()
    if (camera.position.distanceTo(goalP.current) < 0.01) running.current = false
  })
  return null
}

function Skin({ opacity }: { opacity: number }) {
  const mat = { color: '#9fb8c9', transparent: true, opacity, depthWrite: false, roughness: 0.6 }
  const visible = opacity > 0.01
  return (
    <group visible={visible}>
      <mesh position={[0, 0.4, 0]} scale={[1, 1, 0.6]} raycast={() => null}><capsuleGeometry args={[0.42, 1.3, 8, 24]} /><meshStandardMaterial {...mat} /></mesh>
      <mesh position={[0, 1.55, 0]} raycast={() => null}><sphereGeometry args={[0.3, 24, 24]} /><meshStandardMaterial {...mat} /></mesh>
    </group>
  )
}

function FallbackBody(p: SceneProps) {
  return (
    <group>
      <Skin opacity={p.skinOpacity} />
      {ORGANS.map(o => {
        const s = organStyle(o.id, p)
        return o.parts.map((part, i) => (
          <mesh key={`${o.id}-${i}`} position={part.position} scale={part.scale} rotation={part.rotation ?? [0, 0, 0]}
            onPointerOver={e => { e.stopPropagation(); p.onHover(o.id) }}
            onPointerOut={() => p.onHover(null)}
            onClick={e => { e.stopPropagation(); p.onSelect(o.id) }}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshStandardMaterial color={part.color ?? o.color} emissive={part.color ?? o.color} emissiveIntensity={s.emissiveIntensity}
              transparent opacity={s.opacity} roughness={0.5} depthWrite={!s.dim} />
          </mesh>
        ))
      })}
    </group>
  )
}

function GlbBody(p: SceneProps) {
  const { scene } = useGLTF(GLB_URL)
  const model = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse(obj => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(m => m.clone()) : mesh.material.clone()
      let id: string | null = null
      let cur: THREE.Object3D | null = obj
      while (cur && !id) { id = organFromMeshName(cur.name); cur = cur.parent }
      mesh.userData.organId = id
      if (!id) mesh.raycast = () => null
    })
    return clone
  }, [scene])

  useEffect(() => {
    model.traverse(obj => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      const id = mesh.userData.organId as string | null
      const mats = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as THREE.MeshStandardMaterial[]
      mats.forEach(m => {
        m.transparent = true
        if (!id) { m.opacity = p.skinOpacity; m.depthWrite = false; return }
        const s = organStyle(id, p)
        m.opacity = s.opacity
        m.emissive = new THREE.Color(organById(id)?.color ?? '#ffffff')
        m.emissiveIntensity = s.emissiveIntensity
      })
    })
  })

  return (
    <primitive object={model}
      onPointerOver={(e: { stopPropagation: () => void; object: THREE.Object3D }) => { const id = e.object.userData.organId; if (id) { e.stopPropagation(); p.onHover(id) } }}
      onPointerOut={() => p.onHover(null)}
      onClick={(e: { stopPropagation: () => void; object: THREE.Object3D }) => { const id = e.object.userData.organId; if (id) { e.stopPropagation(); p.onSelect(id) } }} />
  )
}

/** Detects a real .glb (Vite returns index.html for missing files, so content-type is checked). */
function useGlbAvailable(url: string) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let alive = true
    fetch(url, { method: 'HEAD' })
      .then(r => alive && setOk(r.ok && !(r.headers.get('content-type') ?? '').includes('text/html')))
      .catch(() => alive && setOk(false))
    return () => { alive = false }
  }, [url])
  return ok
}

export default function BodyScene(p: SceneProps) {
  const glb = useGlbAvailable(GLB_URL)
  const focus = organById(p.selectedId)?.focus ?? null
  return (
    <Canvas camera={{ position: HOME_P, fov: 40 }} onPointerMissed={() => p.onHover(null)}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <directionalLight position={[-3, 1, -4]} intensity={0.4} />
      <Suspense fallback={null}>{glb ? <GlbBody {...p} /> : <FallbackBody {...p} />}</Suspense>
      <OrbitControls makeDefault target={HOME_T} enableDamping minDistance={0.6} maxDistance={8} />
      <CameraRig focus={focus} resetKey={p.resetKey} />
    </Canvas>
  )
}
