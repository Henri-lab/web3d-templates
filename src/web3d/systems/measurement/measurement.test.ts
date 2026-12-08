import { describe, expect, it } from 'vitest'
import { createMeasurement, measureDistance, snapGroundPoint } from './measurement'

describe('measurement system', () => {
  it('returns true Euclidean ground distance', () => {
    expect(measureDistance([0, 0, 0], [3, 0, 4])).toBe(5)
  })

  it('snaps both ground axes', () => {
    expect(snapGroundPoint([1.12, 7, -0.23], true, 0.1)).toEqual([1.1, 0, -0.2])
  })

  it('creates a serializable measurement record', () => {
    const measurement = createMeasurement([0, 0, 0], [0, 0, 2])
    expect(measurement.distance).toBe(2)
    expect(measurement.id).toMatch(/^measure-/)
  })
})
