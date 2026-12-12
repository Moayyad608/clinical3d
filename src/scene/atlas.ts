import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { ATLAS, PIECES, modelUrl, type AtlasSource, type PieceSpec } from './glbConfig'

let loader: GLTFLoader | null = null
const getLoader = () => {
  if (!loader) {
    loader = new GLTFLoader()
    const draco = new DRACOLoader(); draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')
    loader.setDRACOLoader(draco); loader.setMeshoptDecoder(MeshoptDecoder)
  }
  return loader
}
type Bytes = (key: string, loaded: number, total: number) => void
const load = async (url: string, key: string, onBytes: Bytes) => {
  const g = (await getLoader().loadAsync(url, e => onBytes(key, e.loaded, e.total))).scene
  g.userData.slug = key
  return g
}

/** Vite and GitHub Pages answer unknown paths with index.html, so a local file only counts if it is not HTML. */
async function localExists(url: string) {
  try { const r = await fetch(url, { method: 'HEAD' }); return r.ok && !(r.headers.get('content-type') ?? '').includes('text/html') } catch { return false }
}
const getJson = async (url: string, headers?: Record<string, string>) => {
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(8000) })
  if (!r.ok) throw new Error(String(r.status))
  return r.json() as Promise<unknown>
}
/** Candidate asset URLs for one reference organ: PURL JSON-LD, then the CDN graph, then the documented naming pattern. */
async function cdnCandidates(src: AtlasSource): Promise<string[]> {
  const base = `${ATLAS.cdnBase}/${src.slug}/${src.version}`
  const found: string[] = []
  const walk = (v: unknown) => {
    if (typeof v === 'string') {
      if (/\.glb(\?.*)?$/i.test(v)) found.push(/^https?:/i.test(v) ? v : new URL(v.replace(/^\.?\//, ''), v.includes('/') ? `${base}/` : `${base}/assets/`).href)
    } else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  const tries = [
    () => getJson(`${ATLAS.purlBase}/${src.slug}/${src.version}`, { Accept: 'application/ld+json' }),
    () => getJson(`${base}/graph.json`),
    () => getJson(`${base}/graph.jsonld`)
  ]
  for (const t of tries) { try { walk(await t()) } catch { /* next */ } }
  const core = src.slug.replace(/-male(-left|-right)?$/, ''), side = src.slug.match(/(left|right)$/)?.[1]
  const guess = [`${base}/assets/3d-vh-m-${core}.glb`]
  if (side) guess.push(`${base}/assets/3d-vh-m-${core}-${side[0]}.glb`, `${base}/assets/3d-vh-m-${side}-${core}.glb`, `${base}/assets/3d-vh-m-${core}-${side}.glb`)
  return [...new Set([...found, ...guess])]
}

const sourceCache = new Map<string, Promise<THREE.Group | null>>()
function loadSource(src: AtlasSource, onBytes: Bytes): Promise<THREE.Group | null> {
  let hit = sourceCache.get(src.slug)
  if (!hit) {
    hit = (async () => {
      const local = modelUrl(`${src.slug}.glb`)
      if (await localExists(local)) { try { return await load(local, src.slug, onBytes) } catch { /* fall through to CDN */ } }
      for (const u of await cdnCandidates(src)) { try { return await load(u, src.slug, onBytes) } catch { /* next candidate */ } }
      return null
    })()
    sourceCache.set(src.slug, hit)
  }
  return hit
}
/** public/models/<piece>.glb (single combined file) wins; otherwise every atlas source of the piece is loaded in parallel. */
async function loadPiece(spec: PieceSpec, onBytes: Bytes): Promise<THREE.Group[]> {
  const own = modelUrl(`${spec.name}.glb`)
  if (await localExists(own)) { try { return [await load(own, spec.name, onBytes)] } catch { /* use sources */ } }
  const r = await Promise.all(spec.sources.map(s => loadSource(s, onBytes)))
  return r.filter((g): g is THREE.Group => !!g)
}

/** Streams the atlas in the background. `ready` flips once every non-context piece has settled (loaded or given up). */
export function useAtlas(wantContext: boolean) {
  const [models, setModels] = useState<Record<string, THREE.Group[]>>({})
  const [settled, setSettled] = useState<string[]>([])
  const [tick, setTick] = useState(0)
  const bytes = useRef<Record<string, [number, number]>>({})
  const started = useRef(new Set<string>())
  useEffect(() => {
    const onBytes: Bytes = (k, l, t) => { bytes.current[k] = [l, t] }
    for (const spec of PIECES) {
      if (started.current.has(spec.name) || (spec.role === 'context' && !wantContext)) continue
      started.current.add(spec.name)
      loadPiece(spec, onBytes)
        .then(m => setModels(prev => ({ ...prev, [spec.name]: m })))
        .catch(() => undefined)
        .finally(() => setSettled(prev => [...prev, spec.name]))
    }
  }, [wantContext])
  const required = useMemo(() => PIECES.filter(p => p.role !== 'context').map(p => p.name), [])
  const ready = required.every(n => settled.includes(n))
  useEffect(() => { if (ready) return; const id = setInterval(() => setTick(t => t + 1), 300); return () => clearInterval(id) }, [ready])
  void tick
  let l = 0, t = 0
  Object.values(bytes.current).forEach(([a, b]) => { l += a; t += b })
  const percent = ready ? 100 : t > 0 ? Math.min(99, Math.round((100 * l) / t)) : Math.round((100 * settled.filter(n => required.includes(n)).length) / required.length)
  return { models, ready, percent, settled }
}
