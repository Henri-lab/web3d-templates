export interface PointerLookAngles {
  yaw: number
  pitch: number
}

export interface PointerLookTargetInput {
  pointerX: number
  pointerY: number
  anchorX: number
  anchorY: number
  maxYaw: number
  maxPitch: number
  invertX?: boolean
  invertY?: boolean
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function computePointerLookAngles({
  pointerX,
  pointerY,
  anchorX,
  anchorY,
  maxYaw,
  maxPitch,
  invertX = false,
  invertY = false,
}: PointerLookTargetInput): PointerLookAngles {
  const deltaX = clamp(pointerX - anchorX, -1, 1) * (invertX ? -1 : 1)
  const deltaY = clamp(pointerY - anchorY, -1, 1) * (invertY ? -1 : 1)

  return {
    yaw: clamp(deltaX * maxYaw, -maxYaw, maxYaw),
    pitch: clamp(-deltaY * maxPitch, -maxPitch, maxPitch),
  }
}

export function dampPointerLookAngle(
  current: number,
  target: number,
  damping: number,
  deltaSeconds: number,
) {
  const safeDelta = Math.min(Math.max(deltaSeconds, 0), 0.1)
  const alpha = 1 - Math.exp(-Math.max(0, damping) * safeDelta)
  return current + (target - current) * alpha
}

