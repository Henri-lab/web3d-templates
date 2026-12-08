import type { SceneModuleDefinition } from '@/types'

const discoveredModules = import.meta.glob<{ default: SceneModuleDefinition }>(
  './*/index.ts',
  { eager: true },
)

export const WEB3D_MODULES = Object.values(discoveredModules)
  .map((module) => module.default)
  .filter(Boolean)
  .sort((a, b) => (a.order ?? 100) - (b.order ?? 100))
