import type { LightingPreset } from '../../core/types'

export function SceneLighting({ preset }: { preset: LightingPreset }) {
  return (
    <>
      <color attach="background" args={[preset.background]} />
      <fog attach="fog" args={[preset.fog.color, preset.fog.near, preset.fog.far]} />
      <ambientLight color={preset.ambient.color} intensity={preset.ambient.intensity} />
      <hemisphereLight
        args={[preset.hemisphere.sky, preset.hemisphere.ground, preset.hemisphere.intensity]}
      />
      <directionalLight
        position={preset.key.position}
        color={preset.key.color}
        intensity={preset.key.intensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={45}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
      />
      <directionalLight
        position={preset.rim.position}
        color={preset.rim.color}
        intensity={preset.rim.intensity}
      />
    </>
  )
}
