import type { ComponentType } from 'react'

export type Vec3 = [number, number, number]

export type WorkbenchTool = 'select' | 'translate' | 'rotate' | 'scale' | 'measure'

export interface ObjectMaterialSettings {
  color: string
  metalness: number
  roughness: number
  emissive: string
  emissiveIntensity: number
  opacity: number
}

export interface ObjectMotionSettings {
  enabled: boolean
  speed: number
}

export interface CollisionShape {
  enabled: boolean
  size: Vec3
  offset?: Vec3
}

export interface SceneObjectData {
  id: string
  name: string
  kind: string
  position: Vec3
  rotation: Vec3
  scale: Vec3
  visible: boolean
  locked: boolean
  material: ObjectMaterialSettings
  motion: ObjectMotionSettings
  collision: CollisionShape
}

export interface Measurement {
  id: string
  start: Vec3
  end: Vec3
  distance: number
}

export interface ObjectRendererProps {
  data: SceneObjectData
}

export interface ObjectDefinition {
  kind: string
  label: string
  category: string
  icon: string
  create: (overrides?: Partial<SceneObjectData>) => SceneObjectData
  renderer: ComponentType<ObjectRendererProps>
  tags?: string[]
}

export interface SceneDefinition {
  name: string
  objects: SceneObjectData[]
  lightingPreset: string
  cameraPreset: string
}

export interface SceneBuildContext {
  createObject: (kind: string, overrides?: Partial<SceneObjectData>) => SceneObjectData
}

export interface SceneModuleDefinition {
  id: string
  name: string
  description: string
  icon: string
  order?: number
  objectDefinitions?: ObjectDefinition[]
  createScene: (context: SceneBuildContext) => SceneDefinition
}

export interface LightingPreset {
  id: string
  label: string
  background: string
  fog: { color: string; near: number; far: number }
  ambient: { color: string; intensity: number }
  hemisphere: { sky: string; ground: string; intensity: number }
  key: {
    color: string
    intensity: number
    position: Vec3
  }
  rim: {
    color: string
    intensity: number
    position: Vec3
  }
  floor: string
  grid: { cell: string; section: string }
}

export interface CameraPreset {
  id: string
  label: string
  position: Vec3
  target: Vec3
  fov: number
}

export interface MaterialPreset {
  id: string
  label: string
  settings: ObjectMaterialSettings
}

export interface WorkbenchSnapshot {
  version: 2
  activeModuleId: string
  sceneName: string
  quality: 'low' | 'medium' | 'high'
  lightingPresetId: string
  cameraPresetId: string
  gridVisible: boolean
  snapEnabled: boolean
  snapStep: number
  objects: SceneObjectData[]
  measurements: Measurement[]
}

export interface CollisionPair {
  a: string
  b: string
}
