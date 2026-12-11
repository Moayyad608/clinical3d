import * as THREE from 'three'

export type TissueKind = 'smooth' | 'gyri' | 'lobular' | 'fibrous' | 'vessel'

/** Periodic value noise so canvas textures tile without seams. */
function hash(x: number, y: number, s: number) {
  const h = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453
  return h - Math.floor(h)
}
function vnoise(x: number, y: number, p: number, s: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi
  const m = (n: number) => ((n % p) + p) % p
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  const a = hash(m(xi), m(yi), s), b = hash(m(xi + 1), m(yi), s)
  const c = hash(m(xi), m(yi + 1), s), d = hash(m(xi + 1), m(yi + 1), s)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
function fbm(u: number, v: number, freq: number, oct: number, s: number) {
  let sum = 0, amp = 0.5, tot = 0, f = freq
  for (let o = 0; o < oct; o++) { sum += amp * vnoise(u * f, v * f, f, s + o); tot += amp; amp *= 0.5; f *= 2 }
  return sum / tot
}

function sample(kind: TissueKind, u: number, v: number, seed: number): number {
  switch (kind) {
    case 'gyri': { const r = 1 - Math.abs(2 * fbm(u, v, 5, 4, seed) - 1); return 1 - Math.pow(r, 3) }
    case 'lobular': { const r = 1 - Math.abs(2 * fbm(u, v, 8, 3, seed) - 1); return 1 - 0.7 * r * r }
    case 'fibrous': return 0.5 + 0.5 * Math.sin((v * 24 + 3 * fbm(u, v, 4, 2, seed)) * Math.PI * 2)
    case 'vessel': return 0.6 + 0.4 * fbm(u, v, 8, 2, seed)
    default: return fbm(u, v, 6, 3, seed)
  }
}

const cache = new Map<string, THREE.CanvasTexture>()
/** Offscreen-canvas procedural map: 'bump' for surface relief, 'rough' for wet/dry sheen variation. */
export function tissueTexture(kind: TissueKind, role: 'bump' | 'rough'): THREE.CanvasTexture {
  const key = `${kind}:${role}`
  const hit = cache.get(key)
  if (hit) return hit
  const N = kind === 'gyri' ? 256 : 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = N
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(N, N)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let val = sample(kind, x / N, y / N, role === 'rough' ? 17 : 3)
    if (role === 'rough') val = 0.55 + 0.45 * val
    const i = (y * N + x) * 4
    img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.round(255 * Math.min(1, Math.max(0, val)))
    img.data[i + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.anisotropy = 4
  cache.set(key, tex)
  return tex
}

export interface TissueOpts { bump?: number; coat?: number; rough?: number }
export function tissueMaterial(color: string, kind: TissueKind, o: TissueOpts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color, emissive: color, emissiveIntensity: 0,
    roughness: o.rough ?? 0.6, roughnessMap: tissueTexture(kind, 'rough'),
    bumpMap: tissueTexture(kind, 'bump'), bumpScale: o.bump ?? (kind === 'gyri' ? 4 : 1.5),
    clearcoat: o.coat ?? 0.5, clearcoatRoughness: 0.25,
    sheen: 0.35, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ffd6d6'),
    transparent: true, opacity: 1
  })
}
