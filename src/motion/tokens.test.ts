import { describe, expect, it } from 'vitest'
import { themes } from '@/design-system'
import {
  UI_MOTION_TIMINGS,
  createUiMotionEnvironment,
  parseMotionDistance,
  parseMotionTime,
} from './tokens'

describe('motion tokens', () => {
  it('parses CSS time and distance values', () => {
    expect(parseMotionTime('150ms')).toBe(0.15)
    expect(parseMotionTime('0.8s')).toBe(0.8)
    expect(parseMotionDistance('20px')).toBe(20)
    expect(parseMotionDistance('1.25rem')).toBe(20)
  })

  it('resolves every UI timing preset from theme tokens', () => {
    const environment = createUiMotionEnvironment(themes['studio-dark'], false)

    for (const timing of Object.values(UI_MOTION_TIMINGS)) {
      expect(environment.durations[timing.duration]).toBeGreaterThanOrEqual(0)
      expect(environment.easings[timing.ease]).toBeTruthy()
    }
  })

  it('keeps reduced motion as an explicit runtime capability', () => {
    const environment = createUiMotionEnvironment(themes['studio-dark'], true)
    expect(environment.reducedMotion).toBe(true)
  })
})

