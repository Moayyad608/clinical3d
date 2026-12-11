import type { OrganClinicalModule } from '../../types/clinical'
import { heart } from './heart'
import { lungs } from './lungs'
import { liver } from './liver'
import { kidneys } from './kidneys'
import { brain } from './brain'
import { stomach } from './stomach'

/** Register new modules here: import a file exporting an OrganClinicalModule whose id matches an entry in scene/organCatalog.ts */
export const organModules: Record<string, OrganClinicalModule> = { [heart.id]: heart, [lungs.id]: lungs, [liver.id]: liver, [kidneys.id]: kidneys, [brain.id]: brain, [stomach.id]: stomach }

/**
 * Planned-scope notes for catalog organs that do not have a module yet.
 * Empty now: every organ in scene/organCatalog.ts has a registered module.
 */
export const PLANNED_SCOPE: Record<string, string> = {}
