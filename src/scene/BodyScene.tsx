import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { SystemId } from '../types/clinical'
import { ORGANS, organFromMeshName, organById } from './organCatalog'
import { buildOrganParts, buildSilhouette, buildSkeleton } from './anatomy'
import { tissueMaterial } from './tissue'

const HOME_T: [number, number, number] = [0, 0.6, 0]
const HOME_P: [number, number, number] = [0, 0.8, 4.6]
const FRONT_OFFSET: [number, number, number] = [0, 0.05, 1.1]
export const GLB_URL = `${import.meta.env.BASE_URL}models/body.glb`

export interface SceneProps {
  selectedId: string | null
  hoveredId: string | null
  system: SystemId | 'all'
  skinOpacity: number
  showSkeleton: boolean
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

function CameraRig({ focus, offset, resetKey }: { focus: THREE.Vector3Tuple | null; offset: THREE.Vector3Tuple; resetKey: number }) {
  const controls = useThree(s => s.controls) as unknown as THREE.EventDispatcher & { target: THREE.Vector3; update: () => void } | null
  const camera = useThree(s => s.camera)
  const goalT = useRef(new THREE.Vector3(...HOME_T))
  const goalP = useRef(new THREE.Vector3(...HOME_P))
  const running = useRef(false)

  useEffect(() => {
    if (focus) { goalT.current.set(...focus); goalP.current.set(focus[0] + offset[0], focus[1] + offset[1], focus[2] + offset[2]) }
    else { goalT.current.set(...HOME_T); goalP.current.set(...HOME_P) }
    running.current = true
  }, [focus, offset, resetKey])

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

/** Sculpted head, neck, torso and shoulders; opacity is driven by the viewport slider. */
function Silhouette({ opacity }: { opacity: number }) {
  const sil = useMemo(buildSilhouette, [])
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#b9ccdc', roughness: 0.4, clearcoat: 0.3, transparent: true, depthWrite: false, side: THREE.DoubleSide
  }), [])
  mat.opacity = opacity
  const none = () => null
  return (
    <group visible={opacity > 0.01}>
      <mesh geometry={sil.torso} material={mat} scale={[1, 1, 0.72]} raycast={none} />
      <mesh geometry={sil.head} material={mat} raycast={none} />
      {sil.arms.map((g, i) => <mesh key={i} geometry={g} material={mat} raycast={none} />)}
    </group>
  )
}

/** Translucent bone landmarks (skull, spine, ribcage, sternum, clavicles) for orientation; never intercepts pointer events. */
function Skeleton({ visible }: { visible: boolean }) {
  const bones = useMemo(buildSkeleton, [])
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#efe6d2', roughness: 0.55, clearcoat: 0.2, transparent: true, opacity: 0.3, depthWrite: false
  }), [])
  const none = () => null
  return <group visible={visible}>{bones.map((g, i) => <mesh key={i} geometry={g} material={mat} raycast={none} />)}</group>
}

function FallbackBody(p: SceneProps) {
  const parts = useMemo(() => buildOrganParts().map(d => ({ d, mat: tissueMaterial(d.color, d.tissue, d) })), [])
  const pr = useRef(p)
  pr.current = p
  // Smoothly ease emissive glow and system-filter opacity for every sub-part.
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-10 * dt)
    for (const { d, mat } of parts) {
      const s = organStyle(d.organId, pr.current)
      mat.emissiveIntensity += (s.emissiveIntensity - mat.emissiveIntensity) * k
      mat.opacity += (s.opacity - mat.opacity) * k
      mat.depthWrite = mat.opacity > 0.95
    }
  })
  return (
    <group>
      <Silhouette opacity={p.skinOpacity} />
      <Skeleton visible={p.showSkeleton} />
      {parts.map(({ d, mat }, i) => (
        <mesh key={i} geometry={d.geometry} material={mat}
          onPointerOver={e => { e.stopPropagation(); p.onHover(d.organId) }}
          onPointerOut={() => p.onHover(null)}
          onClick={e => { e.stopPropagation(); p.onSelect(d.organId) }} />
      ))}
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
  const organ = organById(p.selectedId)
  return (
    <Canvas camera={{ position: HOME_P, fov: 40 }} onPointerMissed={() => p.onHover(null)}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <directionalLight position={[-3, 1, -4]} intensity={0.5} />
      <pointLight position={[0, 1, 2.5]} intensity={0.6} />
      <Suspense fallback={null}>{glb ? <GlbBody {...p} /> : <FallbackBody {...p} />}</Suspense>
      <OrbitControls makeDefault target={HOME_T} enableDamping minDistance={0.5} maxDistance={8} />
      <CameraRig focus={organ?.focus ?? null} offset={organ?.viewOffset ?? FRONT_OFFSET} resetKey={p.resetKey} />
    </Canvas>
  )
}
