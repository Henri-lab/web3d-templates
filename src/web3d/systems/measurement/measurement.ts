import type { Measurement, Vec3 } from '../../core/types'
import { createId } from '../../core/objects'

export function snapGroundPoint(point: Vec3, enabled: boolean, step: number): Vec3 {
  if (!enabled) return [point[0], 0, point[2]]
  return [Math.round(point[0] / step) * step, 0, Math.round(point[2] / step) * step]
}

export function measureDistance(start: Vec3, end: Vec3) {
  return Math.hypot(end[0] - start[0], end[1] - start[1], end[2] - start[2])
}

export function createMeasurement(start: Vec3, end: Vec3): Measurement {
  return {
    id: createId('measure'),
    start,
    end,
    distance: measureDistance(start, end),
  }
}
