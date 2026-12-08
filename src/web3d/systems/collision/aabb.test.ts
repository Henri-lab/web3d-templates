import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import type { SceneObjectData } from '../../core/types'
import { findCollisions, getWorldBounds } from './aabb'

function object(
  id: string,
  position: [number, number, number],
  size: [number, number, number] = [1, 1, 1],
): SceneObjectData {
  return {
    id,
    name: id,
    kind: 'test',
    position,
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    visible: true,
    locked: false,
    material: {
      color: '#fff',
      metalness: 0,
      roughness: 1,
      emissive: '#000',
      emissiveIntensity: 0,
      opacity: 1,
    },
    motion: { enabled: false, speed: 1 },
    collision: { enabled: true, size },
  }
}

describe('collision AABB system', () => {
  it('detects overlapping placement bounds', () => {
    expect(findCollisions([object('a', [0, 0.5, 0]), object('b', [0.5, 0.5, 0])])).toEqual([
      { a: 'a', b: 'b' },
    ])
  })

  it('keeps separated objects collision-free', () => {
    expect(findCollisions([object('a', [0, 0.5, 0]), object('b', [3, 0.5, 0])])).toEqual([])
  })

  it('applies scale to collision bounds', () => {
    const scaled = object('scaled', [0, 0.5, 0])
    scaled.scale = [2, 1, 1]
    const bounds = getWorldBounds(scaled)

    expect(bounds?.getSize(new THREE.Vector3()).x).toBeCloseTo(2)
  })
})
