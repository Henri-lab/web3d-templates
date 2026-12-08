import { describe, expect, it } from 'vitest'
import { AssetRegistry } from './registry'

describe('asset registry', () => {
  it('loads, filters and searches assets', () => {
    const registry = new AssetRegistry()
    registry.loadManifest({
      version: 1,
      assets: [
        {
          id: 'crane-model',
          type: 'model',
          path: 'models/crane.glb',
          source: 'internal',
          license: 'Client-Owned',
          tags: ['factory', 'metal'],
        },
        {
          id: 'studio-lighting',
          type: 'hdri',
          path: 'hdri/studio.hdr',
          source: 'internal',
          license: 'Commercial',
        },
      ],
    })

    expect(registry.list('model')).toHaveLength(1)
    expect(registry.search('factory')[0].id).toBe('crane-model')
    expect(registry.search('studio')[0].id).toBe('studio-lighting')
  })

  it('rejects duplicate ids', () => {
    const registry = new AssetRegistry()
    const asset = {
      id: 'same',
      type: 'texture' as const,
      path: 'textures/a.webp',
      source: 'internal',
      license: 'CC0',
    }
    registry.register(asset)
    expect(() => registry.register(asset)).toThrow('Duplicate asset id')
  })
})
