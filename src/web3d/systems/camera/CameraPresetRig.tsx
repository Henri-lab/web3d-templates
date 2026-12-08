import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { CameraPreset } from '../../core/types'

export function CameraPresetRig({ preset }: { preset: CameraPreset }) {
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    camera.position.set(...preset.position)
    camera.lookAt(...preset.target)
    if ('fov' in camera) {
      camera.fov = preset.fov
      camera.updateProjectionMatrix()
    }
  }, [camera, preset])

  return (
    <OrbitControls
      key={preset.id}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={3}
      maxDistance={35}
      maxPolarAngle={Math.PI * 0.49}
      target={preset.target}
    />
  )
}
