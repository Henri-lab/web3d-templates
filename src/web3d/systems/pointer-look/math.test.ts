import { describe, expect, it } from 'vitest'
import {
  computePointerLookAngles,
  dampPointerLookAngle,
} from './math'

describe('pointer look math', () => {
  it('maps pointer offsets to limited yaw and pitch', () => {
    expect(
      computePointerLookAngles({
        pointerX: 0.7,
        pointerY: 0.4,
        anchorX: 0,
        anchorY: 0,
        maxYaw: 0.5,
        maxPitch: 0.25,
      }),
    ).toEqual({
      yaw: 0.35,
      pitch: -0.1,
    })
  })

  it('clamps motion outside the configured angular limits', () => {
    expect(
      computePointerLookAngles({
        pointerX: 4,
        pointerY: -3,
        anchorX: 0,
        anchorY: 0,
        maxYaw: 0.4,
        maxPitch: 0.2,
      }),
    ).toEqual({
      yaw: 0.4,
      pitch: 0.2,
    })
  })

  it('supports inverted axes and frame-rate independent damping', () => {
    expect(
      computePointerLookAngles({
        pointerX: 0.5,
        pointerY: 0.5,
        anchorX: 0,
        anchorY: 0,
        maxYaw: 0.4,
        maxPitch: 0.2,
        invertX: true,
        invertY: true,
      }),
    ).toEqual({
      yaw: -0.2,
      pitch: 0.1,
    })

    const at60Fps = dampPointerLookAngle(0, 1, 8, 1 / 60)
    const at30Fps = dampPointerLookAngle(0, 1, 8, 1 / 30)
    expect(at30Fps).toBeCloseTo(1 - (1 - at60Fps) ** 2)
  })
})

