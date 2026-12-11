export type SystemId = 'cardiovascular' | 'respiratory' | 'gi' | 'renal' | 'neuro'
export type Vec3 = [number, number, number]

export interface BedsideStep { phase: string; title: string; items: string[] }
export interface DecisionBranch { when: string; action: string; urgent?: boolean }

export interface PathophysLink { mechanism: string; sign: string }
export interface Pathology {
  id: string
  name: string
  definition: string
  etiology: string[]
  riskFactors: string[]
  pathophysiology: PathophysLink[]
  diagnostics: { criteria: string[]; cutoffs: string[]; goldStandard: string }
  management: { acute: string[]; definitive: string[]; interventional: string[] }
}

export interface DifferentialRow {
  condition: string
  history: string
  exam: string
  ecgLabs: string
  imagingFirstLine: string
  imagingGoldStandard: string
  contraindications: string
}
export interface Pitfall { trap: string; why: string; fix: string }
export interface Reference { title: string; source: string; kind: 'Guideline' | 'UpToDate' | 'PubMed'; url: string }

export interface OrganClinicalModule {
  id: string
  name: string
  system: SystemId
  presentation: string
  bedside: { steps: BedsideStep[]; nextBestStep: DecisionBranch[] }
  pathologies: Pathology[]
  differentials: { title: string; rows: DifferentialRow[] }
  pearls: string[]
  pitfalls: Pitfall[]
  cases: SimCase[]
  references: Reference[]
}

export interface OrganMeta {
  id: string
  label: string
  system: SystemId
  meshNames: string[]
  parts: { position: Vec3; scale: Vec3; rotation?: Vec3; color?: string }[]
  color: string
  focus: Vec3
}

export interface SimOption { text: string; correct: boolean; feedback: string }
export interface SimCheckpoint {
  stage: 'Initial stabilization & triage' | 'Most discriminating history/exam' | 'Next best diagnostic test' | 'Definitive management & contraindication check'
  reveal: string
  prompt: string
  options: SimOption[]
  teaching: string
}
export interface SimCase {
  id: string
  title: string
  targetDifferential: string
  vignette: string
  vitals: { label: string; value: string }[]
  checkpoints: SimCheckpoint[]
  debrief: { diagnosis: string; pivots: string[]; mimicsExcluded: string[]; takeaways: string[] }
}
