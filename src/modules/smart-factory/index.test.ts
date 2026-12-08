import { describe, expect, it } from 'vitest'
import { Web3DRegistry } from '@/web3d/core'
import { primitiveObjectDefinitions } from '@/web3d/objects'
import { findCollisions } from '@/web3d/systems/collision'
import { smartFactoryModule } from './index'

describe('smart factory module', () => {
  it('starts without placement collisions', () => {
    const registry = new Web3DRegistry(
      [smartFactoryModule],
      primitiveObjectDefinitions,
    )
    const scene = registry.createScene('smart-factory')

    expect(findCollisions(scene.objects)).toEqual([])
  })
})
