import type { SimOption } from '../../../types/clinical'
export const ST = {
  triage: 'Initial stabilization & triage',
  hx: 'Most discriminating history/exam',
  test: 'Next best diagnostic test',
  mgmt: 'Definitive management & contraindication check'
} as const
export const o = (text: string, correct: boolean, feedback: string): SimOption => ({ text, correct, feedback })
