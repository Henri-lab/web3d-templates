import type {
  CollisionShape,
  ObjectDefinition,
  ObjectMaterialSettings,
  ObjectMotionSettings,
  ObjectRendererProps,
  SceneObjectData,
  Vec3,
} from './types'

let sequence = 0

export function createId(prefix: string) {
  sequence += 1
  const suffix =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8)
      : `${Date.now().toString(36)}-${sequence}`
  return `${prefix}-${suffix}`
}

export interface ObjectBlueprint {
  kind: string
  label: string
  category: string
  icon: string
  renderer: ObjectDefinition['renderer']
  material: ObjectMaterialSettings
  collision: CollisionShape
  position?: Vec3
  rotation?: Vec3
  scale?: Vec3
  motion?: Partial<ObjectMotionSettings>
  tags?: string[]
}

export function defineObject(blueprint: ObjectBlueprint): ObjectDefinition {
  return {
    kind: blueprint.kind,
    label: blueprint.label,
    category: blueprint.category,
    icon: blueprint.icon,
    tags: blueprint.tags,
    renderer: blueprint.renderer,
    create: (overrides = {}) => {
      const base: SceneObjectData = {
        id: createId(blueprint.kind),
        name: blueprint.label,
        kind: blueprint.kind,
        position: blueprint.position ?? [0, 0, 0],
        rotation: blueprint.rotation ?? [0, 0, 0],
        scale: blueprint.scale ?? [1, 1, 1],
        visible: true,
        locked: false,
        material: { ...blueprint.material },
        motion: { enabled: false, speed: 1, ...blueprint.motion },
        collision: {
          enabled: blueprint.collision.enabled,
          size: [...blueprint.collision.size],
          offset: [...(blueprint.collision.offset ?? [0, 0, 0])],
        },
      }

      return {
        ...base,
        ...overrides,
        material: { ...base.material, ...overrides.material },
        motion: { ...base.motion, ...overrides.motion },
        collision: {
          ...base.collision,
          ...overrides.collision,
          size: [
            ...(overrides.collision?.size ?? base.collision.size),
          ] as Vec3,
          offset: [
            ...(overrides.collision?.offset ?? base.collision.offset ?? [0, 0, 0]),
          ] as Vec3,
        },
      }
    },
  }
}

export type { ObjectRendererProps }
