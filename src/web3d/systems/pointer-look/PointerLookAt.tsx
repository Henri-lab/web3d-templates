import { useEffect, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Vec3 } from '@/types'
import {
  computePointerLookAngles,
  dampPointerLookAngle,
} from './math'

export interface PointerLookAtProps {
  enabled?: boolean
  source?: 'window' | 'canvas'
  pivot?: Vec3
  rotation?: Vec3
  maxYaw?: number
  maxPitch?: number
  damping?: number
  invertX?: boolean
  invertY?: boolean
  children: ReactNode
}

export function PointerLookAt({
  enabled = true,
  source = 'window',
  pivot = [0, 0, 0],
  rotation = [0, 0, 0],
  maxYaw = Math.PI / 5,
  maxPitch = Math.PI / 8,
  damping = 9,
  invertX = false,
  invertY = false,
  children,
}: PointerLookAtProps) {
  const lookGroupRef = useRef<THREE.Group>(null)
  const pointerRef = useRef(new THREE.Vector2(0, 0))
  const anglesRef = useRef({ yaw: 0, pitch: 0 })
  const worldPosition = useRef(new THREE.Vector3())
  const projectedPosition = useRef(new THREE.Vector3())
  const { camera, gl } = useThree()

  useEffect(() => {
    if (lookGroupRef.current) lookGroupRef.current.rotation.order = 'YXZ'
  }, [])

  useEffect(() => {
    if (!enabled || source !== 'window') {
      pointerRef.current.set(0, 0)
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = gl.domElement.getBoundingClientRect()
      if (bounds.width === 0 || bounds.height === 0) return
      pointerRef.current.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
      )
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [enabled, gl, source])

  useFrame((state, delta) => {
    const object = lookGroupRef.current
    if (!object) return

    const pointerX =
      enabled && source === 'canvas' ? state.pointer.x : pointerRef.current.x
    const pointerY =
      enabled && source === 'canvas' ? state.pointer.y : pointerRef.current.y

    object.getWorldPosition(worldPosition.current)
    projectedPosition.current.copy(worldPosition.current).project(camera)
    const target = enabled
      ? computePointerLookAngles({
          pointerX,
          pointerY,
          anchorX: projectedPosition.current.x,
          anchorY: projectedPosition.current.y,
          maxYaw,
          maxPitch,
          invertX,
          invertY,
        })
      : { yaw: 0, pitch: 0 }

    anglesRef.current.yaw = dampPointerLookAngle(
      anglesRef.current.yaw,
      target.yaw,
      damping,
      delta,
    )
    anglesRef.current.pitch = dampPointerLookAngle(
      anglesRef.current.pitch,
      target.pitch,
      damping,
      delta,
    )

    object.rotation.y = anglesRef.current.yaw
    object.rotation.x = anglesRef.current.pitch
  })

  return (
    <group position={pivot} rotation={rotation}>
      <group ref={lookGroupRef}>{children}</group>
    </group>
  )
}

