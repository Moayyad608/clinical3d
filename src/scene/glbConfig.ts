import * as THREE from 'three'
import { targetBoxes } from './anatomy'
import atlasJson from './atlasSources.json'

export interface AtlasSource { slug: string; version: string }
export interface PieceSpec { name: string; role: 'skin' | 'skeleton' | 'organ' | 'context'; organId?: string; keep?: string; sources: AtlasSource[] }
export interface AtlasConfig { cdnBase: string; purlBase: string; release: string; pieces: PieceSpec[] }
export const ATLAS = atlasJson as unknown as AtlasConfig
/** Pieces in load order. `<name>.glb` in public/models always overrides the atlas sources for that piece. */
export const PIECES = ATLAS.pieces
export const modelUrl = (file: string) => `${import.meta.env.BASE_URL}models/${file}`

export interface AtlasUiStatus { ready: boolean; percent: number; real: string[]; total: number }
export interface Placement { s: number; o: THREE.Vector3 }
const maxDim = (b: THREE.Box3) => { const v = b.getSize(new THREE.Vector3()); return Math.max(v.x, v.y, v.z) }
export const fitBox = (src: THREE.Box3, dst: THREE.Box3): Placement => {
  const s = maxDim(dst) / maxDim(src)
  return { s, o: dst.getCenter(new THREE.Vector3()).sub(src.getCenter(new THREE.Vector3()).multiplyScalar(s)) }
}

/**
 * world = s * local + o (boxes are already orientation-corrected).
 * normalize=false (default): all files share the atlas coordinate frame, so ONE uniform scale/offset aligns the whole
 *   assembly (reference = skin, else skeleton, else the union of loaded organs) and centers it in the viewport.
 * normalize=true: every file is fitted on its own to its anatomical target box (for a single organ from another source).
 */
export function computeTransforms(names: string[], boxes: Record<string, THREE.Box3>, normalize: boolean): Record<string, Placement> {
  const T = targetBoxes(), out: Record<string, Placement> = {}
  if (normalize) { names.forEach(n => { out[n] = fitBox(boxes[n], T[n]) }); return out }
  const ref = names.includes('skin') ? 'skin' : names.includes('skeleton') ? 'skeleton' : null
  let src: THREE.Box3, dst: THREE.Box3
  if (ref) { src = boxes[ref]; dst = T[ref] }
  else { src = boxes[names[0]].clone(); dst = T[names[0]].clone(); names.slice(1).forEach(n => { src.union(boxes[n]); dst.union(T[n]) }) }
  const f = fitBox(src, dst)
  names.forEach(n => { out[n] = f })
  return out
}
/** Context layers (vasculature) always follow the shared assembly transform. */
export function placeContext(names: string[], boxes: Record<string, THREE.Box3>, ctx: THREE.Box3): Placement {
  return names.length ? computeTransforms(names, boxes, false)[names[0]] : fitBox(ctx, targetBoxes().skin)
}
