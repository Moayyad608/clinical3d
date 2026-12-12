import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Vec3 } from '../types/clinical'
import type { TissueKind } from './tissue'

export interface PartDef { organId: string; name: string; geometry: THREE.BufferGeometry; color: string; tissue: TissueKind; bump?: number; coat?: number; rough?: number }

const V = (p: Vec3) => new THREE.Vector3(p[0], p[1], p[2])
const n3 = (x: number, y: number, z: number) => (Math.sin(3.1 * x + 1.7 * y + 0.5) + Math.sin(4.3 * y + 2.1 * z + 1.3) + Math.sin(5.2 * z + 3.3 * x + 2.1)) / 3
const smooth = (g: THREE.BufferGeometry) => { g.computeVertexNormals(); return g }

/** Sculpted ellipsoid: fn deforms the unit sphere, then it is scaled, rotated and placed in world space. */
function blob(c: Vec3, r: Vec3, fn?: (v: THREE.Vector3) => void, rot: Vec3 = [0, 0, 0], wob = 0.02) {
  const g = new THREE.SphereGeometry(1, 48, 32)
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); fn?.(v)
    v.multiplyScalar(1 + wob * n3(v.x * 3, v.y * 3, v.z * 3)); pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.scale(r[0], r[1], r[2])
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])))
  g.translate(c[0], c[1], c[2])
  return smooth(g)
}
const curve = (pts: Vec3[]) => new THREE.CatmullRomCurve3(pts.map(V), false, 'catmullrom', 0.5)
const tube = (pts: Vec3[], r: number, segs = 40, radial = 10) => new THREE.TubeGeometry(curve(pts), segs, r, radial, false)

/** Tube with a radius profile r(t, angle): used for stomach, pancreas, aorta and brainstem. */
function vtube(pts: Vec3[], rf: (t: number, a: number) => number, segs = 64, radial = 18) {
  const c = curve(pts), fr = c.computeFrenetFrames(segs, false)
  const pos: number[] = [], uv: number[] = [], idx: number[] = []
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, P = c.getPointAt(t), N = fr.normals[i], B = fr.binormals[i]
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, r = rf(t, a), cs = -Math.cos(a), sn = Math.sin(a)
      pos.push(P.x + r * (cs * N.x + sn * B.x), P.y + r * (cs * N.y + sn * B.y), P.z + r * (cs * N.z + sn * B.z))
      uv.push(j / radial, t)
    }
  }
  for (let i = 1; i <= segs; i++) for (let j = 1; j <= radial; j++) {
    const a = (radial + 1) * (i - 1) + (j - 1), b = (radial + 1) * i + (j - 1), c2 = (radial + 1) * i + j, d = (radial + 1) * (i - 1) + j
    idx.push(a, b, d, b, c2, d)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return smooth(g)
}
function orient(g: THREE.BufferGeometry, from: Vec3, to: Vec3, at: Vec3) {
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(from).normalize(), V(to).normalize()))
  g.translate(at[0], at[1], at[2]); return smooth(g)
}

export function buildOrganParts(): PartDef[] {
  const parts: PartDef[] = []
  const add = (organId: string, name: string, geometry: THREE.BufferGeometry, color: string, tissue: TissueKind, o: Partial<PartDef> = {}) =>
    parts.push({ organId, name, geometry, color, tissue, ...o })

  // ---------- HEART & GREAT VESSELS ----------
  const hc = V([0.06, 0.6, 0.08])
  const hq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0.7, -0.6, 0.35).normalize())
  const hv = (p: Vec3): Vec3 => { const q = V(p).applyQuaternion(hq).add(hc); return [q.x, q.y, q.z] }
  const prof: THREE.Vector2[] = []
  for (let i = 0; i <= 18; i++) { const t = i / 18; prof.push(new THREE.Vector2(0.115 * Math.pow(1 - t, 0.8) * (1 + 0.1 * Math.sin(t * 3)), 0.13 - 0.28 * t)) }
  const vent = new THREE.LatheGeometry(prof.reverse(), 40); // apex-to-base order gives outward-facing normals
   vent.scale(1, 1, 0.85); vent.applyQuaternion(hq); vent.translate(hc.x, hc.y, hc.z)
  add('heart', 'Ventricles', smooth(vent), '#b83a3f', 'smooth', { coat: 0.7 })
  const sulcus = new THREE.TorusGeometry(0.118, 0.011, 8, 48); sulcus.rotateX(Math.PI / 2); sulcus.scale(1, 1, 0.85); sulcus.translate(0, 0.115, 0); sulcus.applyQuaternion(hq); sulcus.translate(hc.x, hc.y, hc.z)
  add('heart', 'Coronary sulcus', smooth(sulcus), '#d9b26a', 'fibrous', { coat: 0.2 })
  const ra = hv([-0.09, 0.12, 0.02])
  add('heart', 'Right atrium', blob(ra, [0.06, 0.075, 0.06]), '#a8333a', 'smooth', { coat: 0.6 })
  add('heart', 'Left atrium', blob(hv([0.07, 0.14, -0.07]), [0.055, 0.05, 0.055]), '#a8333a', 'smooth')
  add('heart', 'Left auricle', blob(hv([0.12, 0.12, 0.045]), [0.03, 0.03, 0.03]), '#9d2f36', 'smooth')
  add('heart', 'LAD artery', tube([[0.0, 0.1, 0.09], [0, 0, 0.062], [0, -0.08, 0.034], [0, -0.14, 0.01]].map(p => hv(p as Vec3)), 0.0065, 24, 8), '#d4584f', 'vessel')
  add('heart', 'RCA', tube([[-0.02, 0.12, 0.1], [-0.1, 0.11, 0.06], [-0.115, 0.1, -0.02], [-0.06, 0.1, -0.09]].map(p => hv(p as Vec3)), 0.006, 24, 8), '#d4584f', 'vessel')
  const bc = hv([-0.02, 0.13, 0.01])
  add('heart', 'Aorta and arch', vtube([bc, [0.0, 0.82, 0.05], [0.02, 0.95, 0.03], [0.07, 0.98, -0.03], [0.12, 0.9, -0.11], [0.11, 0.7, -0.15], [0.07, 0.4, -0.16], [0.04, 0.1, -0.15], [0.03, -0.2, -0.14]], t => 0.036 - 0.011 * t, 80, 14), '#c4403f', 'vessel', { coat: 0.6 })
  add('heart', 'Brachiocephalic trunk', tube([[0.0, 0.97, 0.03], [-0.04, 1.08, 0.02], [-0.07, 1.2, 0.0]], 0.015, 20, 8), '#c4403f', 'vessel')
  add('heart', 'Right subclavian', tube([[-0.07, 1.2, 0.0], [-0.16, 1.2, -0.01], [-0.3, 1.15, -0.03]], 0.012, 20, 8), '#c4403f', 'vessel')
  add('heart', 'Right carotid', tube([[-0.07, 1.2, 0.0], [-0.05, 1.35, -0.01]], 0.01, 12, 8), '#c4403f', 'vessel')
  add('heart', 'Left common carotid', tube([[0.04, 0.98, 0.0], [0.03, 1.12, -0.01], [0.025, 1.32, -0.02]], 0.012, 20, 8), '#c4403f', 'vessel')
  add('heart', 'Left subclavian', tube([[0.08, 0.98, -0.03], [0.14, 1.1, -0.04], [0.25, 1.16, -0.03]], 0.013, 20, 8), '#c4403f', 'vessel')
  add('heart', 'Superior vena cava', tube([[-0.07, 1.2, 0.0], [-0.075, 0.95, 0.01], [ra[0], ra[1] + 0.04, ra[2]]], 0.022, 30, 10), '#4c6db5', 'vessel')
  add('heart', 'Inferior vena cava', tube([[-0.06, -0.15, -0.1], [-0.06, 0.1, -0.09], [-0.065, 0.35, -0.03], [ra[0], ra[1] - 0.04, ra[2]]], 0.026, 40, 10), '#4c6db5', 'vessel')
  add('heart', 'Pulmonary trunk', tube([[0.03, 0.68, 0.1], [0.05, 0.76, 0.11], [0.06, 0.84, 0.07], [0.05, 0.88, 0.03]], 0.028, 24, 10), '#6f8fd8', 'vessel')
  add('heart', 'Right pulmonary artery', tube([[0.05, 0.88, 0.03], [-0.05, 0.88, 0.0], [-0.17, 0.84, -0.02]], 0.019, 24, 8), '#6f8fd8', 'vessel')
  add('heart', 'Left pulmonary artery', tube([[0.05, 0.88, 0.03], [0.14, 0.88, -0.03], [0.2, 0.82, -0.04]], 0.019, 24, 8), '#6f8fd8', 'vessel')

  // ---------- LUNGS & TRACHEA ----------
  const lobe = (med: number, o: { apex?: boolean; flat?: boolean; notch?: boolean }) => (v: THREE.Vector3) => {
    if (o.apex) v.x *= 1 - 0.25 * Math.max(0, v.y)
    if (v.x * med > 0) v.x *= 0.8
    if (o.flat) { const m = -0.8 + 0.25 * (v.x * v.x + v.z * v.z); if (v.y < m) v.y = m }
    if (o.notch) { const k = Math.max(0, v.z) * Math.max(0, v.x * med) * Math.max(0, 0.3 - v.y); v.x -= med * k * 1.2; v.z -= k * 0.8 }
  }
  const lung = { color: '#e9a9b8', bump: 1.2, coat: 0.5 }
  add('lungs', 'Right upper lobe', blob([-0.2, 0.93, 0], [0.14, 0.19, 0.13], lobe(1, { apex: true }), [0, 0, 0], 0.03), lung.color, 'lobular', lung)
  add('lungs', 'Right middle lobe', blob([-0.22, 0.73, 0.06], [0.14, 0.08, 0.12], lobe(1, {}), [0, 0, 0], 0.03), lung.color, 'lobular', lung)
  add('lungs', 'Right lower lobe', blob([-0.2, 0.55, -0.05], [0.15, 0.17, 0.17], lobe(1, { flat: true }), [0, 0, 0], 0.03), lung.color, 'lobular', lung)
  add('lungs', 'Left upper lobe', blob([0.2, 0.9, 0], [0.13, 0.2, 0.14], lobe(-1, { apex: true, notch: true }), [0, 0, 0], 0.03), lung.color, 'lobular', lung)
  add('lungs', 'Left lower lobe', blob([0.2, 0.54, -0.05], [0.14, 0.17, 0.17], lobe(-1, { flat: true }), [0, 0, 0], 0.03), lung.color, 'lobular', lung)
  add('lungs', 'Trachea', tube([[0, 1.36, 0.02], [0, 1.1, 0.0], [0, 0.88, -0.01]], 0.035, 30, 14), '#c8d6e0', 'fibrous', { coat: 0.3, bump: 3 })
  add('lungs', 'Right main bronchus', tube([[0, 0.88, -0.01], [-0.06, 0.82, -0.01], [-0.12, 0.76, -0.01]], 0.026, 16, 10), '#c8d6e0', 'fibrous', { coat: 0.3, bump: 3 })
  add('lungs', 'Left main bronchus', tube([[0, 0.88, -0.01], [0.07, 0.82, -0.01], [0.15, 0.75, -0.01]], 0.022, 16, 10), '#c8d6e0', 'fibrous', { coat: 0.3, bump: 3 })

  // ---------- LIVER & BILIARY TRACT ----------
  const liv = { color: '#8c4a30', coat: 0.6 }
  add('liver', 'Right hepatic lobe', blob([-0.15, 0.34, 0.04], [0.2, 0.1, 0.15], v => { const t = (v.x + 1) / 2; v.y *= 1 - 0.5 * t * t; v.y = Math.max(v.y, -0.6) }, [0, 0, 0.12]), liv.color, 'lobular', liv)
  add('liver', 'Left hepatic lobe', blob([0.0, 0.345, 0.08], [0.1, 0.06, 0.1], v => { const t = (v.x + 1) / 2; v.y *= 1 - 0.6 * t * t }, [0, 0, -0.08]), '#96523a', 'lobular', liv)
  const fal = new THREE.Shape()
  fal.moveTo(0.0, 0.41); fal.lineTo(0.17, 0.36); fal.lineTo(0.19, 0.3); fal.lineTo(0.08, 0.32); fal.lineTo(0.0, 0.36); fal.closePath()
  const falG = new THREE.ExtrudeGeometry(fal, { depth: 0.004, bevelEnabled: false }); falG.rotateY(-Math.PI / 2); falG.translate(-0.045, 0, 0)
  add('liver', 'Falciform ligament', smooth(falG), '#ecdcb7', 'smooth', { coat: 0.2 })
  const gbP: THREE.Vector2[] = [[0, 0], [0.35, 0.1], [0.55, 0.5], [0.6, 0.9], [0.45, 1.3], [0.2, 1.7], [0.08, 2.0], [0.07, 2.2]].map(p => new THREE.Vector2(p[0], p[1]))
  const gb = new THREE.LatheGeometry(gbP, 24); gb.scale(0.034, 0.034, 0.034)
  const neck = V([-0.08, 0.255, 0.095]), dn = new THREE.Vector3(0.7, 0.63, -0.35).normalize()
  const gbPos = neck.clone().addScaledVector(dn, -0.075)
  add('liver', 'Gallbladder', orient(gb, [0, 1, 0], [dn.x, dn.y, dn.z], [gbPos.x, gbPos.y, gbPos.z]), '#3f8f4f', 'smooth', { coat: 0.9, rough: 0.3 })
  add('liver', 'Cystic and common bile duct', tube([[neck.x, neck.y, neck.z], [-0.06, 0.23, 0.085], [-0.04, 0.19, 0.07], [-0.02, 0.155, 0.05], [0.0, 0.13, 0.035]], 0.006, 24, 8), '#8aa84a', 'vessel')
  add('liver', 'Common hepatic duct', tube([[-0.11, 0.32, 0.05], [-0.06, 0.27, 0.06], [-0.04, 0.2, 0.07]], 0.005, 16, 8), '#8aa84a', 'vessel')

  // ---------- UPPER GI & PANCREAS ----------
  add('stomach', 'Stomach', vtube([[0.18, 0.47, 0.02], [0.21, 0.38, 0.05], [0.19, 0.28, 0.07], [0.12, 0.22, 0.08], [0.04, 0.22, 0.08], [-0.035, 0.235, 0.075]],
    (t, a) => { const base = t < 0.55 ? 0.04 + 0.04 * Math.sin((t / 0.55) * Math.PI) : 0.04 - 0.022 * ((t - 0.55) / 0.45); return base * Math.min(1, Math.sqrt(t / 0.06)) * (1 + 0.04 * Math.sin(a * 3 + t * 9)) }, 80, 24),
    '#d9915e', 'smooth', { coat: 0.7 })
  add('stomach', 'Esophagus', tube([[0.0, 1.3, -0.05], [0.02, 0.95, -0.08], [0.06, 0.6, -0.06], [0.12, 0.48, -0.01], [0.16, 0.46, 0.02]], 0.014, 50, 10), '#d98a80', 'fibrous', { coat: 0.5, bump: 1 })
  add('stomach', 'Duodenum', tube([[-0.035, 0.235, 0.075], [-0.07, 0.21, 0.06], [-0.095, 0.14, 0.02], [-0.085, 0.07, 0.0], [-0.04, 0.045, 0.0], [0.02, 0.05, 0.0]], 0.018, 50, 12), '#e0a07a', 'smooth', { coat: 0.6 })
  add('stomach', 'Pancreas', vtube([[-0.05, 0.11, 0.01], [-0.01, 0.14, 0.0], [0.06, 0.17, -0.02], [0.15, 0.22, -0.06]],
    (t, a) => { const b = t < 0.3 ? 0.03 : t < 0.7 ? 0.022 : 0.022 - 0.01 * ((t - 0.7) / 0.3); return b * (1 + 0.22 * Math.sin(a * 6 + t * 30) * Math.sin(t * 12 + 1)) }, 70, 20),
    '#e6c27b', 'lobular', { coat: 0.3, bump: 3 })

  // ---------- KIDNEYS & URINARY TRACT ----------
  const kid = (med: number) => (v: THREE.Vector3) => { const d = Math.max(0, v.x * med) * Math.exp(-4 * v.y * v.y); v.x -= med * d * 0.9 }
  const kc = { color: '#a8403f', coat: 0.6 }
  add('kidneys', 'Left kidney', blob([0.165, 0.22, -0.14], [0.05, 0.1, 0.045], kid(-1), [0, 0, 0.2], 0.015), kc.color, 'smooth', kc)
  add('kidneys', 'Right kidney', blob([-0.165, 0.14, -0.14], [0.05, 0.1, 0.045], kid(1), [0, 0, -0.2], 0.015), kc.color, 'smooth', kc)
  const adr = (c: Vec3) => { const g = new THREE.ConeGeometry(0.028, 0.03, 5); g.scale(1, 0.7, 0.8); g.translate(c[0], c[1], c[2]); return smooth(g) }
  add('kidneys', 'Left adrenal gland', adr([0.15, 0.325, -0.13]), '#d8b04a', 'smooth', { coat: 0.3 })
  add('kidneys', 'Right adrenal gland', adr([-0.145, 0.245, -0.13]), '#d8b04a', 'smooth', { coat: 0.3 })
  add('kidneys', 'Left renal artery', tube([[0.04, 0.17, -0.15], [0.09, 0.19, -0.15], [0.13, 0.2, -0.14]], 0.008, 16, 8), '#c4403f', 'vessel')
  add('kidneys', 'Right renal artery', tube([[0.04, 0.16, -0.15], [-0.04, 0.15, -0.16], [-0.12, 0.14, -0.15]], 0.008, 16, 8), '#c4403f', 'vessel')
  add('kidneys', 'Left renal vein', tube([[0.13, 0.215, -0.13], [0.08, 0.22, -0.12], [0.0, 0.2, -0.11], [-0.055, 0.18, -0.09]], 0.011, 24, 8), '#4c6db5', 'vessel')
  add('kidneys', 'Right renal vein', tube([[-0.13, 0.135, -0.13], [-0.09, 0.15, -0.11], [-0.062, 0.16, -0.09]], 0.011, 12, 8), '#4c6db5', 'vessel')
  add('kidneys', 'Left ureter', tube([[0.135, 0.19, -0.135], [0.12, 0.08, -0.135], [0.115, -0.15, -0.12], [0.1, -0.4, -0.06], [0.045, -0.56, 0.03]], 0.006, 50, 8), '#e8d27a', 'vessel')
  add('kidneys', 'Right ureter', tube([[-0.135, 0.11, -0.135], [-0.12, 0.0, -0.135], [-0.115, -0.2, -0.12], [-0.1, -0.42, -0.06], [-0.045, -0.56, 0.03]], 0.006, 50, 8), '#e8d27a', 'vessel')
  add('kidneys', 'Bladder', blob([0, -0.58, 0.06], [0.065, 0.05, 0.055]), '#c98b8b', 'smooth', { coat: 0.6 })

  // ---------- BRAIN & CNS ----------
  const hemi = (med: number) => (v: THREE.Vector3) => { if (v.x * med > 0) v.x *= 0.75; const k = 1 + 0.05 * n3(v.x * 7, v.y * 7, v.z * 7); v.multiplyScalar(k) }
  add('brain', 'Left cerebral hemisphere', blob([0.072, 1.65, 0.01], [0.075, 0.1, 0.14], hemi(-1), [0, 0, 0], 0.01), '#d8b0b4', 'gyri', { coat: 0.6, rough: 0.5 })
  add('brain', 'Right cerebral hemisphere', blob([-0.072, 1.65, 0.01], [0.075, 0.1, 0.14], hemi(1), [0, 0, 0], 0.01), '#d8b0b4', 'gyri', { coat: 0.6, rough: 0.5 })
  add('brain', 'Left temporal lobe', blob([0.085, 1.575, 0.03], [0.04, 0.035, 0.075], undefined, [0, 0, 0.1]), '#d0a6ab', 'gyri', { coat: 0.6 })
  add('brain', 'Right temporal lobe', blob([-0.085, 1.575, 0.03], [0.04, 0.035, 0.075], undefined, [0, 0, -0.1]), '#d0a6ab', 'gyri', { coat: 0.6 })
  add('brain', 'Cerebellum', blob([0, 1.56, -0.115], [0.085, 0.045, 0.06]), '#c4958f', 'fibrous', { coat: 0.4, bump: 2.5 })
  add('brain', 'Brainstem', vtube([[0, 1.6, -0.02], [0, 1.52, -0.06], [0, 1.43, -0.07]], t => 0.03 - 0.014 * t, 30, 14), '#d9c3a0', 'smooth', { coat: 0.4 })
  return parts
}

/** Semi-transparent head, neck, torso and shoulder silhouette (lathe profile + sculpted head). */
export function buildSilhouette() {
  const pr: [number, number][] = [[0.001, -0.68], [0.3, -0.66], [0.37, -0.55], [0.34, -0.25], [0.31, 0.0], [0.37, 0.4], [0.43, 0.75], [0.45, 1.05], [0.38, 1.18], [0.22, 1.26], [0.125, 1.32], [0.11, 1.42], [0.001, 1.46]]
  const torso = new THREE.LatheGeometry(pr.map(p => new THREE.Vector2(p[0], p[1])), 48)
  const head = blob([0, 1.62, 0], [0.19, 0.245, 0.22], v => {
    v.x *= 1 - 0.3 * Math.max(0, -v.y - 0.1); v.z += 0.12 * Math.max(0, -v.y - 0.4)
    if (v.z > 0.7 && Math.abs(v.x) < 0.15 && Math.abs(v.y + 0.1) < 0.2) v.z *= 1.1
  }, [0, 0, 0], 0.005)
  const arm = (s: number) => { const g = new THREE.CapsuleGeometry(0.072, 0.55, 8, 16); g.rotateZ(s * 0.12); g.translate(s * 0.53, 0.78, 0); return smooth(g) }
  return { torso, head, arms: [arm(1), arm(-1)] }
}

/** Skeletal landmarks: skull, mandible, spine with vertebral bodies, 10 rib pairs, sternum and clavicles. */
export function buildSkeleton() {
  const skull = blob([0, 1.63, 0], [0.175, 0.225, 0.205], v => { v.x *= 1 - 0.3 * Math.max(0, -v.y - 0.1) }, [0, 0, 0], 0.004)
  const jaw = tube([[-0.12, 1.5, 0.0], [-0.1, 1.43, 0.12], [0, 1.4, 0.17], [0.1, 1.43, 0.12], [0.12, 1.5, 0.0]], 0.01, 30, 6)
  const spinePts: Vec3[] = [[0, 1.38, -0.08], [0, 1.2, -0.15], [0, 0.9, -0.2], [0, 0.55, -0.19], [0, 0.2, -0.15], [0, -0.1, -0.17], [0, -0.45, -0.12]]
  const spineCurve = curve(spinePts)
  const spine = tube(spinePts, 0.01, 60, 6)
  const vb: THREE.BufferGeometry[] = []
  for (let i = 0; i < 24; i++) {
    const t = i / 23, p = spineCurve.getPointAt(t)
    const g = new THREE.CylinderGeometry(0.02 + 0.012 * t, 0.02 + 0.012 * t, 0.024, 10); g.translate(p.x, p.y, p.z); vb.push(g)
  }
  const ax = [0.22, 0.28, 0.32, 0.35, 0.37, 0.38, 0.38, 0.37, 0.35, 0.32]
  const rb: THREE.BufferGeometry[] = []
  for (const side of [-1, 1]) for (let k = 0; k < 10; k++) {
    const pts: Vec3[] = []
    for (let i = 0; i <= 12; i++) {
      const th = (i / 12) * 0.97 * Math.PI
      pts.push([side * (0.04 + ax[k] * Math.sin(th)), 1.1 - 0.085 * k - (0.1 + 0.012 * k) * (th / (0.97 * Math.PI)), -0.18 + 0.42 * (1 - Math.cos(th)) / 2])
    }
    rb.push(tube(pts, 0.008, 24, 6))
  }
  const sh = new THREE.Shape()
  ;([[-0.035, 1.12], [0.035, 1.12], [0.03, 1.02], [0.022, 1.02], [0.022, 0.62], [0.012, 0.55], [0, 0.52], [-0.012, 0.55], [-0.022, 0.62], [-0.022, 1.02], [-0.03, 1.02]] as [number, number][])
    .forEach((p, i) => (i === 0 ? sh.moveTo(p[0], p[1]) : sh.lineTo(p[0], p[1])))
  const sternum = new THREE.ExtrudeGeometry(sh, { depth: 0.016, bevelEnabled: false }); sternum.translate(0, 0, 0.232)
  const clav = [1, -1].map(s => tube([[s * 0.035, 1.12, 0.23], [s * 0.2, 1.15, 0.17], [s * 0.38, 1.12, 0.04]], 0.011, 24, 6))
  const bones = [skull, jaw, spine, mergeGeometries(vb)!, mergeGeometries(rb)!, sternum, ...clav]
  bones.forEach(b => b.computeVertexNormals())
  return bones
}

/** Core extent of each procedural organ (no vessels/ducts), used to place and scale real .glb files. */
const CORE: Record<string, RegExp> = { heart: /Ventricles|atrium/, lungs: /lobe/, liver: /hepatic lobe/, stomach: /^$/, kidneys: /kidney$/, brain: /./ }
let boxCache: Record<string, THREE.Box3> | null = null
export function targetBoxes(): Record<string, THREE.Box3> {
  if (boxCache) return boxCache
  const out: Record<string, THREE.Box3> = {}
  const grow = (key: string, b: THREE.Box3) => { if (out[key]) out[key].union(b); else out[key] = b.clone() }
  for (const p of buildOrganParts()) {
    p.geometry.computeBoundingBox()
    if (p.name === 'Pancreas') grow('pancreas', p.geometry.boundingBox!)
    if (!CORE[p.organId]?.test(p.name)) continue
    grow(p.organId, p.geometry.boundingBox!)
  }
  // Upper GI piece (pancreas + small and large intestine from the atlas) spans the abdomen.
  out.stomach = new THREE.Box3(new THREE.Vector3(-0.3, -0.4, -0.15), new THREE.Vector3(0.3, 0.5, 0.2))
  const sil = buildSilhouette()
  sil.torso.computeBoundingBox()
  const tb = sil.torso.boundingBox!.clone(); tb.min.z *= 0.72; tb.max.z *= 0.72
  grow('skin', tb)
  for (const g of [sil.head, ...sil.arms]) { g.computeBoundingBox(); grow('skin', g.boundingBox!) }
  for (const g of buildSkeleton()) { g.computeBoundingBox(); grow('skeleton', g.boundingBox!) }
  return (boxCache = out)
}
