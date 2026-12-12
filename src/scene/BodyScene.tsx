import { Component, Fragment, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { SystemId } from '../types/clinical'
import { organById } from './organCatalog'
import { buildOrganParts, buildSilhouette, buildSkeleton, targetBoxes, type PartDef } from './anatomy'
import { tissueMaterial } from './tissue'
import { PIECES, computeTransforms, maxDim, placeContext, type AtlasUiStatus, type PieceSpec, type Placement } from './glbConfig'
import { useAtlas } from './atlas'

const HOME_T: [number, number, number] = [0, 0.6, 0]
const HOME_P: [number, number, number] = [0, 0.8, 4.6]
const FRONT_OFFSET: [number, number, number] = [0, 0.05, 1.1]

export interface SceneProps {
  selectedId: string | null
  hoveredId: string | null
  system: SystemId | 'all'
  skinOpacity: number
  showSkeleton: boolean
  normalize: boolean
  showVasculature: boolean
  flip: boolean
  onStatus: (s: AtlasUiStatus) => void
  resetKey: number
  onSelect: (id: string) => void
  onHover: (id: string | null) => void
}

function organStyle(id: string, p: SceneProps) {
  const meta = organById(id)
  const inSystem = p.system === 'all' || meta?.system === p.system
  const active = p.selectedId === id || p.hoveredId === id
  const sel = p.selectedId === id
  return { opacity: inSystem ? 1 : 0.12, flat: active ? (sel ? 0.9 : 0.55) : 0, glb: active ? (sel ? 0.3 : 0.16) : 0 }
}

class Boundary extends Component<{ fallback: ReactNode; onError?: () => void; children: ReactNode }, { err: boolean }> {
  state = { err: false }
  static getDerivedStateFromError() { return { err: true } }
  componentDidCatch() { this.props.onError?.() }
  render() { return this.state.err ? this.props.fallback : this.props.children }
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

/* ---------- Procedural fallbacks (used per piece when its .glb is missing or fails to load) ---------- */
function Silhouette({ opacity }: { opacity: number }) {
  const sil = useMemo(buildSilhouette, [])
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b9ccdc', roughness: 0.4, clearcoat: 0.3, transparent: true, depthWrite: false, side: THREE.DoubleSide }), [])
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
function Skeleton({ visible }: { visible: boolean }) {
  const bones = useMemo(buildSkeleton, [])
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#efe6d2', roughness: 0.55, clearcoat: 0.2, transparent: true, opacity: 0.3, depthWrite: false }), [])
  const none = () => null
  return <group visible={visible}>{bones.map((g, i) => <mesh key={i} geometry={g} material={mat} raycast={none} />)}</group>
}
let procCache: { d: PartDef; mat: THREE.MeshPhysicalMaterial }[] | null = null
const procParts = () => (procCache ??= buildOrganParts().map(d => ({ d, mat: tissueMaterial(d.color, d.tissue, d) })))

function ProceduralOrgan({ organId, p, only }: { organId: string; p: SceneProps; only?: string }) {
  const mine = useMemo(() => procParts().filter(x => x.d.organId === organId && (!only || new RegExp(only).test(x.d.name))), [organId, only])
  const pr = useRef(p); pr.current = p
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-10 * dt), s = organStyle(organId, pr.current)
    for (const { mat } of mine) {
      mat.emissiveIntensity += (s.flat - mat.emissiveIntensity) * k
      mat.opacity += (s.opacity - mat.opacity) * k
      mat.depthWrite = mat.opacity > 0.95
    }
  })
  return (
    <group>
      {mine.map(({ d, mat }, i) => (
        <mesh key={i} geometry={d.geometry} material={mat}
          onPointerOver={e => { e.stopPropagation(); p.onHover(organId) }}
          onPointerOut={() => p.onHover(null)}
          onClick={e => { e.stopPropagation(); p.onSelect(organId) }} />
      ))}
    </group>
  )
}

function Fallback({ f, p, only }: { f: PieceSpec; p: SceneProps; only?: string }) {
  if (f.role === 'skin') return <Silhouette opacity={p.skinOpacity} />
  if (f.role === 'skeleton') return <Skeleton visible={p.showSkeleton} />
  if (f.role === 'context') return null
  return <ProceduralOrgan organId={f.organId!} p={p} only={only} />
}

/* ---------- Real .glb pieces ---------- */
function toPhysical(m: THREE.Material): THREE.MeshPhysicalMaterial {
  if (m instanceof THREE.MeshPhysicalMaterial) return m.clone()
  const n = new THREE.MeshPhysicalMaterial()
  if (m instanceof THREE.MeshStandardMaterial) { THREE.MeshStandardMaterial.prototype.copy.call(n, m); return n }
  const b = m as THREE.MeshBasicMaterial
  if (b.color) n.color.copy(b.color)
  if (b.map) n.map = b.map
  return n
}

function GlbPiece({ f, models, p, place, euler, onBox }: { f: PieceSpec; models: THREE.Group[]; p: SceneProps; place: Placement | null; euler: THREE.Euler; onBox: (name: string, b: THREE.Box3) => void }) {
  const pr = useRef(p); pr.current = p
  const { root, mats, box, anchorBox } = useMemo(() => {
    const root = new THREE.Group()
    const mats: THREE.MeshPhysicalMaterial[] = []
    const tint = new THREE.Color(organById(f.organId ?? null)?.color ?? '#ffffff')
    for (const m of models) root.add(m.clone(true))
    root.traverse(obj => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      if (!mesh.geometry.attributes.normal) mesh.geometry.computeVertexNormals()
      const list = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).map(m => {
        const n = toPhysical(m)
        if (f.role === 'organ') {
          // Wet-tissue sheen. Glow reuses the albedo map so surface detail survives highlighting.
          n.clearcoat = 0.6; n.clearcoatRoughness = 0.22; n.sheen = 0.3; n.sheenRoughness = 0.5; n.sheenColor = new THREE.Color('#ffd9d4')
          n.roughness = Math.min(0.75, Math.max(0.3, n.roughness)); n.metalness = 0; n.envMapIntensity = 1.1
          if (n.map) { n.emissiveMap = n.map; n.emissive = new THREE.Color('#ffffff') } else n.emissive = tint.clone()
          n.emissiveIntensity = 0
        } else {
          n.transparent = true; n.depthWrite = false
          n.opacity = f.role === 'skeleton' ? 0.35 : f.role === 'context' ? 0.6 : 0.2
          if (f.role === 'skin') n.side = THREE.DoubleSide
        }
        mats.push(n); return n
      })
      mesh.material = Array.isArray(mesh.material) ? list : list[0]
      // Every mesh in an organ file belongs to that organ (mesh names inside the file are ignored).
      if (f.role === 'organ') mesh.userData.organId = f.organId; else mesh.raycast = () => null
    })
    root.updateMatrixWorld(true)
    const anchorObj = f.anchor ? root.children.find(c => c.userData.slug === f.anchor) : undefined
    return { root, mats, box: new THREE.Box3().setFromObject(root), anchorBox: anchorObj ? new THREE.Box3().setFromObject(anchorObj) : null }
  }, [models, f])

  useLayoutEffect(() => { onBox(f.name, box); if (anchorBox) onBox(`${f.name}:anchor`, anchorBox) }, [box, anchorBox, f.name, onBox])

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-10 * dt), q = pr.current
    if (f.role === 'skin') { mats.forEach(m => { m.opacity = q.skinOpacity }); return }
    if (f.role !== 'organ') return
    const s = organStyle(f.organId!, q)
    for (const m of mats) {
      m.emissiveIntensity += (s.glb - m.emissiveIntensity) * k
      m.opacity += (s.opacity - m.opacity) * k
      m.transparent = m.opacity < 0.999
      m.depthWrite = m.opacity > 0.95
    }
  })

  const visible = !!place && (f.role === 'skin' ? p.skinOpacity > 0.01 : f.role === 'skeleton' ? p.showSkeleton : f.role === 'context' ? p.showVasculature : true)
  const bind = f.role === 'organ' ? {
    onPointerOver: (e: { stopPropagation: () => void }) => { e.stopPropagation(); p.onHover(f.organId!) },
    onPointerOut: () => p.onHover(null),
    onClick: (e: { stopPropagation: () => void }) => { e.stopPropagation(); p.onSelect(f.organId!) }
  } : {}
  return (
    <group visible={visible} position={place ? [place.o.x, place.o.y, place.o.z] : [0, 0, 0]} scale={place ? place.s : 1}>
      <group rotation={euler}><primitive object={root} {...bind} /></group>
    </group>
  )
}

function Body({ onFocus, ...p }: SceneProps & { onFocus: (m: Record<string, THREE.Vector3Tuple>) => void }) {
  const { onStatus } = p
  const atlas = useAtlas(p.showVasculature)
  const [raw, setRaw] = useState<Record<string, THREE.Box3>>({})
  const report = useCallback((n: string, b: THREE.Box3) => setRaw(prev => (prev[n] === b ? prev : { ...prev, [n]: b })), [])
  // Real pieces are swapped in together once every piece has settled, so the assembly aligns once and never jumps.
  const main = useMemo(() => PIECES.filter(s => s.role !== 'context' && atlas.ready && atlas.models[s.name]?.length).map(s => s.name), [atlas.ready, atlas.models])
  const ctxReal = !!atlas.models.vasculature?.length
  const skinReal = main.includes('skin')

  // Atlas files may be Z-up; detect it from the skin and stand the body upright. "Flip 180" fixes front/back.
  const euler = useMemo(() => {
    const b = raw.skin
    let rx = 0
    if (b && main.includes('skin')) { const v = b.getSize(new THREE.Vector3()); if (v.z > v.y * 1.2) rx = -Math.PI / 2 }
    return new THREE.Euler(rx, p.flip ? Math.PI : 0, 0, 'YXZ')
  }, [raw.skin, main, p.flip])
  const rot = useMemo(() => {
    const m = new THREE.Matrix4().makeRotationFromEuler(euler), out: Record<string, THREE.Box3> = {}
    for (const [n, b] of Object.entries(raw)) out[n] = b.clone().applyMatrix4(m)
    return out
  }, [raw, euler])
  const placements = useMemo(() => (main.length && main.every(n => rot[n]) ? computeTransforms(main, rot, p.normalize) : null), [main, rot, p.normalize])
  const ctxPlace = useMemo(() => (ctxReal && rot.vasculature && (placements || !main.length) ? placeContext(placements ? main : [], rot, rot.vasculature) : null), [ctxReal, rot, placements, main])

  // The atlas has no stomach, so the procedural one is scaled and positioned relative to the real pancreas.
  const anchorXf = useMemo(() => {
    const spec = PIECES.find(x => x.anchor), pl = spec && placements?.[spec.name], b = spec && rot[`${spec.name}:anchor`]
    if (!spec || !pl || !b) return null
    const pt = targetBoxes().pancreas
    return { pos: b.getCenter(new THREE.Vector3()).multiplyScalar(pl.s).add(pl.o), k: (pl.s * maxDim(b)) / maxDim(pt), local: pt.getCenter(new THREE.Vector3()) }
  }, [placements, rot])

  // Real organs sit wherever the atlas puts them, so the camera focuses on their placed centers.
  useEffect(() => {
    const m: Record<string, THREE.Vector3Tuple> = {}
    if (placements) for (const f of PIECES) {
      const pl = placements[f.name]
      if (f.role !== 'organ' || !pl || !rot[f.name]) continue
      const c = rot[f.name].getCenter(new THREE.Vector3()).multiplyScalar(pl.s).add(pl.o)
      m[f.organId!] = [c.x, c.y, c.z]
    }
    onFocus(m)
  }, [placements, rot, onFocus])

  const realKey = main.join(',')
  useEffect(() => {
    const withAtlas = PIECES.filter(s => s.role !== 'context' && s.sources.length).map(s => s.name)
    onStatus({ ready: atlas.ready, percent: atlas.percent, real: (realKey ? realKey.split(',') : []).filter(n => withAtlas.includes(n)), total: withAtlas.length })
  }, [atlas.ready, atlas.percent, realKey, onStatus])

  return (
    <group>
      {PIECES.map(f => {
        const ctx = f.role === 'context'
        const has = ctx ? ctxReal : main.includes(f.name)
        const placed = ctx ? !!ctxPlace : !!placements?.[f.name]
        return (
          <Fragment key={f.name}>
            {has && <GlbPiece f={f} models={atlas.models[f.name]} p={p} place={ctx ? ctxPlace : placements?.[f.name] ?? null} euler={euler} onBox={report} />}
            {!ctx && (!has || !placed) && !(f.role === 'skeleton' && skinReal) && <Fallback f={f} p={p} />}
            {!ctx && has && placed && f.keep && anchorXf && (
              <group position={anchorXf.pos} rotation={[0, p.flip ? Math.PI : 0, 0]} scale={anchorXf.k}>
                <group position={[-anchorXf.local.x, -anchorXf.local.y, -anchorXf.local.z]}><Fallback f={f} p={p} only={f.keep} /></group>
              </group>
            )}
          </Fragment>
        )
      })}
    </group>
  )
}

export default function BodyScene(p: SceneProps) {
  const organ = organById(p.selectedId)
  const [focusMap, setFocusMap] = useState<Record<string, THREE.Vector3Tuple>>({})
  return (
    <Canvas camera={{ position: HOME_P, fov: 40 }} gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }} onPointerMissed={() => p.onHover(null)}>
      <ambientLight intensity={0.2} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} color="#fff1e0" />
      <directionalLight position={[-4, 2, 3]} intensity={0.55} color="#cfe3ff" />
      <directionalLight position={[0, 3, -5]} intensity={1.1} color="#9fc2ff" />
      <Boundary fallback={null}><Suspense fallback={null}><Environment preset="studio" /></Suspense></Boundary>
      <Body {...p} onFocus={setFocusMap} />
      <ContactShadows position={[0, -0.72, 0]} opacity={0.35} scale={4} blur={2.6} far={1.6} />
      <OrbitControls makeDefault target={HOME_T} enableDamping minDistance={0.5} maxDistance={8} />
      <CameraRig focus={organ ? (focusMap[organ.id] ?? organ.focus) : null} offset={organ?.viewOffset ?? FRONT_OFFSET} resetKey={p.resetKey} />
    </Canvas>
  )
}
