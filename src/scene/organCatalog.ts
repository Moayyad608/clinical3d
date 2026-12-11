import type { OrganMeta, SystemId } from '../types/clinical'

export const SYSTEMS: { id: SystemId | 'all'; label: string }[] = [
  { id: 'all', label: 'All systems' },
  { id: 'cardiovascular', label: 'Cardiovascular' },
  { id: 'respiratory', label: 'Respiratory' },
  { id: 'gi', label: 'GI / Hepatobiliary' },
  { id: 'renal', label: 'Renal' },
  { id: 'neuro', label: 'Neuro' }
]

/** meshNames: substrings matched (case-insensitive) against node names in /public/models/body.glb */
export const ORGANS: OrganMeta[] = [
  { id: 'heart', label: 'Heart', system: 'cardiovascular', meshNames: ['heart'], color: '#d6404a', focus: [0.08, 0.62, 0.08],
    parts: [{ position: [0.08, 0.62, 0.08], scale: [0.13, 0.15, 0.12], rotation: [0, 0, -0.5] }] },
  { id: 'lungs', label: 'Lungs', system: 'respiratory', meshNames: ['lung'], color: '#e9a3b4', focus: [0, 0.75, 0],
    parts: [{ position: [-0.21, 0.75, 0], scale: [0.16, 0.3, 0.17] }, { position: [0.21, 0.75, 0], scale: [0.16, 0.3, 0.17] }] },
  { id: 'liver', label: 'Liver & Biliary Tract', system: 'gi', meshNames: ['liver', 'hepat', 'gallbladder', 'biliary'], color: '#8a4b2f', focus: [-0.16, 0.28, 0.08],
    parts: [{ position: [-0.18, 0.3, 0.06], scale: [0.25, 0.13, 0.14], rotation: [0, 0, 0.2] },
      { position: [-0.1, 0.2, 0.12], scale: [0.035, 0.06, 0.035], color: '#4f9a5b' }] },
  { id: 'stomach', label: 'Upper GI & Pancreas', system: 'gi', meshNames: ['stomach', 'pancrea', 'duoden'], color: '#d9915e', focus: [0.12, 0.27, 0.06],
    parts: [{ position: [0.17, 0.33, 0.07], scale: [0.13, 0.11, 0.1], rotation: [0, 0, -0.6] },
      { position: [0.02, 0.21, 0.02], scale: [0.2, 0.035, 0.05], rotation: [0, 0, 0.12], color: '#e6c27b' }] },
  { id: 'kidneys', label: 'Kidneys', system: 'renal', meshNames: ['kidney'], color: '#a8403f', focus: [0, 0.1, -0.08],
    parts: [{ position: [-0.17, 0.1, -0.1], scale: [0.06, 0.1, 0.05] }, { position: [0.17, 0.1, -0.1], scale: [0.06, 0.1, 0.05] }] },
  { id: 'brain', label: 'Brain', system: 'neuro', meshNames: ['brain'], color: '#c9a7d6', focus: [0, 1.58, 0],
    parts: [{ position: [0, 1.58, 0], scale: [0.22, 0.19, 0.24] }] }
]

export const organById = (id: string | null) => ORGANS.find(o => o.id === id) ?? null
export const organFromMeshName = (name: string) =>
  ORGANS.find(o => o.meshNames.some(m => name.toLowerCase().includes(m.toLowerCase())))?.id ?? null
