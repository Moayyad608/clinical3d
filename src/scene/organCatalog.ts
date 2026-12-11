import type { OrganMeta, SystemId } from '../types/clinical'

export const SYSTEMS: { id: SystemId | 'all'; label: string }[] = [
  { id: 'all', label: 'All systems' },
  { id: 'cardiovascular', label: 'Cardiovascular' },
  { id: 'respiratory', label: 'Respiratory' },
  { id: 'gi', label: 'GI / Hepatobiliary' },
  { id: 'renal', label: 'Renal' },
  { id: 'neuro', label: 'Neuro' }
]

/**
 * meshNames: substrings matched (case-insensitive) against node names in an optional /public/models/body.glb.
 * focus: camera target; viewOffset: camera position relative to the target (default is a front view).
 */
export const ORGANS: OrganMeta[] = [
  { id: 'heart', label: 'Heart', system: 'cardiovascular', meshNames: ['heart', 'aort', 'vena', 'pulmonary trunk', 'coronary'], color: '#d6404a', focus: [0.03, 0.78, 0.05] },
  { id: 'lungs', label: 'Lungs', system: 'respiratory', meshNames: ['lung', 'trache', 'bronch'], color: '#e9a3b4', focus: [0, 0.8, 0.0] },
  { id: 'liver', label: 'Liver & Biliary Tract', system: 'gi', meshNames: ['liver', 'hepat', 'gallbladder', 'biliary'], color: '#8a4b2f', focus: [-0.1, 0.28, 0.08], viewOffset: [-0.1, 0.1, 0.9] },
  { id: 'stomach', label: 'Upper GI & Pancreas', system: 'gi', meshNames: ['stomach', 'pancrea', 'duoden', 'esophag'], color: '#d9915e', focus: [0.06, 0.22, 0.06], viewOffset: [0.05, 0.1, 0.9] },
  { id: 'kidneys', label: 'Kidneys & Urinary Tract', system: 'renal', meshNames: ['kidney', 'adrenal', 'renal', 'ureter', 'bladder'], color: '#a8403f', focus: [0, 0.1, -0.12], viewOffset: [0, 0.15, -1.2] },
  { id: 'brain', label: 'Brain & CNS', system: 'neuro', meshNames: ['brain', 'cerebr', 'cerebell'], color: '#c9a7d6', focus: [0, 1.62, 0.05], viewOffset: [0, 0.05, 0.9] }
]

export const organById = (id: string | null) => ORGANS.find(o => o.id === id) ?? null
export const organFromMeshName = (name: string) =>
  ORGANS.find(o => o.meshNames.some(m => name.toLowerCase().includes(m.toLowerCase())))?.id ?? null
