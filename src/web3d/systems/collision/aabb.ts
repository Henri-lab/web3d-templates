import * as THREE from 'three'
import type { CollisionPair, SceneObjectData } from '../../core/types'

export function getWorldBounds(object: SceneObjectData) {
  if (!object.collision.enabled) return null

  const offset = new THREE.Vector3(...(object.collision.offset ?? [0, 0, 0]))
  offset.multiply(new THREE.Vector3(...object.scale))

  const quaternion = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(...object.rotation),
  )
  const center = offset
    .clone()
    .applyQuaternion(quaternion)
    .add(new THREE.Vector3(...object.position))

  const size = new THREE.Vector3(...object.collision.size)
  const half = size.multiply(new THREE.Vector3(...object.scale)).multiplyScalar(0.5)
  const rotation = new THREE.Matrix4().makeRotationFromQuaternion(quaternion)
  const e = rotation.elements

  const halfX =
    Math.abs(e[0]) * half.x + Math.abs(e[4]) * half.y + Math.abs(e[8]) * half.z
  const halfY =
    Math.abs(e[1]) * half.x + Math.abs(e[5]) * half.y + Math.abs(e[9]) * half.z
  const halfZ =
    Math.abs(e[2]) * half.x + Math.abs(e[6]) * half.y + Math.abs(e[10]) * half.z

  return new THREE.Box3(
    center.clone().sub(new THREE.Vector3(halfX, halfY, halfZ)),
    center.clone().add(new THREE.Vector3(halfX, halfY, halfZ)),
  )
}

export function findCollisions(objects: SceneObjectData[]): CollisionPair[] {
  const candidates = objects
    .filter((object) => object.visible)
    .map((object) => ({ object, bounds: getWorldBounds(object) }))
    .filter(
      (entry): entry is { object: SceneObjectData; bounds: THREE.Box3 } =>
        entry.bounds !== null,
    )

  const collisions: CollisionPair[] = []
  for (let i = 0; i < candidates.length; i += 1) {
    for (let j = i + 1; j < candidates.length; j += 1) {
      const a = candidates[i]
      const b = candidates[j]
      if (a.bounds.clone().expandByScalar(-0.001).intersectsBox(b.bounds)) {
        collisions.push({ a: a.object.id, b: b.object.id })
      }
    }
  }
  return collisions
}

export function getCollidingIds(collisions: CollisionPair[]) {
  return new Set(collisions.flatMap((pair) => [pair.a, pair.b]))
}
