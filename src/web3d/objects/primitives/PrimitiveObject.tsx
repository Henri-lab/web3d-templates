import type { ObjectRendererProps } from '../../core/types'

export function PrimitiveObject({ data }: ObjectRendererProps) {
  const geometry = (() => {
    switch (data.kind) {
      case 'sphere':
        return <sphereGeometry args={[0.6, 32, 32]} />
      case 'cylinder':
        return <cylinderGeometry args={[0.55, 0.55, 1.5, 32]} />
      case 'cone':
        return <coneGeometry args={[0.65, 1.5, 32]} />
      case 'torus':
        return <torusGeometry args={[0.55, 0.18, 20, 48]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  })()

  return (
    <mesh castShadow receiveShadow>
      {geometry}
      <meshStandardMaterial
        color={data.material.color}
        metalness={data.material.metalness}
        roughness={data.material.roughness}
        emissive={data.material.emissive}
        emissiveIntensity={data.material.emissiveIntensity}
        transparent={data.material.opacity < 1}
        opacity={data.material.opacity}
        depthWrite={data.material.opacity >= 0.99}
      />
    </mesh>
  )
}
