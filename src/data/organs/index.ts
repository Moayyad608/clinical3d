import type { OrganClinicalModule } from '../../types/clinical'
import { heart } from './heart'
import { lungs } from './lungs'

/** Register new modules here: import a file exporting an OrganClinicalModule whose id matches an entry in scene/organCatalog.ts */
export const organModules: Record<string, OrganClinicalModule> = { [heart.id]: heart, [lungs.id]: lungs }
