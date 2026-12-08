import { WEB3D_MODULES } from '@/modules'
import { Web3DRegistry } from './core'
import { primitiveObjectDefinitions } from './objects'

export const DEFAULT_MODULE_ID = 'smart-factory'
export const web3dRegistry = new Web3DRegistry(
  WEB3D_MODULES,
  primitiveObjectDefinitions,
)

export * from './core'
export * from './objects'
export * from './systems/assets'
export * from './systems/camera'
export * from './systems/collision'
export * from './systems/lighting'
export * from './systems/materials'
export * from './systems/measurement'
export * from './systems/motion'
export * from './systems/pointer-look'
