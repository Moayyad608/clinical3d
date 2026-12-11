import type { OrganClinicalModule } from '../../types/clinical'
import { heart } from './heart'
import { lungs } from './lungs'
import { liver } from './liver'
import { kidneys } from './kidneys'
import { brain } from './brain'

/** Register new modules here: import a file exporting an OrganClinicalModule whose id matches an entry in scene/organCatalog.ts */
export const organModules: Record<string, OrganClinicalModule> = { [heart.id]: heart, [lungs.id]: lungs, [liver.id]: liver, [kidneys.id]: kidneys, [brain.id]: brain }

/**
 * Liver and stomach are separate 3D catalog ids, so they get separate modules.
 * Scope text appears in the workspace until the module file is added.
 */
export const PLANNED_SCOPE: Record<string, string> = {
  stomach: 'Upper GI & Pancreas: stomach, duodenum and pancreas.'
}
