import { describe, expect, it } from 'vitest'
import { defineObject } from './objects'
import { Web3DRegistry } from './registry'
import type { ObjectDefinition, SceneModuleDefinition } from './types'

const material = {
  color: '#ffffff',
  metalness: 0,
  roughness: 0.5,
  emissive: '#000000',
  emissiveIntensity: 0,
  opacity: 1,
}

const box: ObjectDefinition = defineObject({
  kind: 'test-box',
  label: 'Test Box',
  category: 'test',
  icon: '□',
  renderer: () => null,
  material,
  collision: { enabled: true, size: [1, 1, 1] },
})

const moduleDefinition: SceneModuleDefinition = {
  id: 'test-module',
  name: 'Test Module',
  description: 'Minimal module',
  icon: 'T',
  objectDefinitions: [box],
  createScene: ({ createObject }) => ({
    name: 'Test Scene',
    lightingPreset: 'factory',
    cameraPreset: 'isometric',
    objects: [createObject('test-box', { id: 'box-1', name: 'Box 1' })],
  }),
}

describe('Web3DRegistry', () => {
  it('registers modules and builds isolated scenes', () => {
    const registry = new Web3DRegistry([moduleDefinition])
    const scene = registry.createScene('test-module')

    expect(scene.name).toBe('Test Scene')
    expect(scene.objects).toHaveLength(1)
    expect(scene.objects[0].kind).toBe('test-box')
  })

  it('allows modules to use built-in object definitions', () => {
    const registry = new Web3DRegistry(
      [
        {
          ...moduleDefinition,
          objectDefinitions: [],
          createScene: ({ createObject }) => ({
            name: 'Primitive Scene',
            lightingPreset: 'studio',
            cameraPreset: 'front',
            objects: [createObject('test-box')],
          }),
        },
      ],
      [box],
    )

    expect(registry.createScene('test-module').objects[0].kind).toBe('test-box')
  })

  it('keeps module-specific palettes scoped to the active module', () => {
    const shared = defineObject({
      kind: 'shared-box',
      label: 'Shared Box',
      category: 'shared',
      icon: '□',
      renderer: () => null,
      material,
      collision: { enabled: true, size: [1, 1, 1] },
    })
    const otherDefinition = defineObject({
      kind: 'other-box',
      label: 'Other Box',
      category: 'other',
      icon: '○',
      renderer: () => null,
      material,
      collision: { enabled: true, size: [1, 1, 1] },
    })
    const registry = new Web3DRegistry(
      [
        moduleDefinition,
        {
          ...moduleDefinition,
          id: 'other-module',
          objectDefinitions: [otherDefinition],
        },
      ],
      [shared],
    )

    expect(
      registry.getObjectDefinitionsForModule('test-module').map((item) => item.kind),
    ).toEqual(['shared-box', 'test-box'])
  })

  it('rejects duplicate object kinds', () => {
    expect(() => new Web3DRegistry([], [box, box])).toThrow('Duplicate object kind')
  })
})
