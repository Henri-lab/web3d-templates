import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { ObjectMaterialSettings, ObjectMotionSettings } from '@/types'
import { useMotionClock } from '@/web3d/systems/motion'

interface FactoryObjectProps {
  material: ObjectMaterialSettings
  motion: ObjectMotionSettings
}

function IndustrialMaterial({
  material,
  color,
  metalness = material.metalness,
  roughness = material.roughness,
  emissive = material.emissive,
  emissiveIntensity = material.emissiveIntensity,
}: {
  material: ObjectMaterialSettings
  color?: string
  metalness?: number
  roughness?: number
  emissive?: string
  emissiveIntensity?: number
}) {
  return (
    <meshStandardMaterial
      color={color ?? material.color}
      metalness={metalness}
      roughness={roughness}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      transparent={material.opacity < 1}
      opacity={material.opacity}
      depthWrite={material.opacity >= 0.99}
    />
  )
}

export function CraneModel({ material, motion }: FactoryObjectProps) {
  const trolleyRef = useRef<THREE.Group>(null)
  const hoistRef = useRef<THREE.Group>(null)
  const phaseRef = useMotionClock(motion)

  useFrame(() => {
    if (trolleyRef.current) {
      trolleyRef.current.position.x = Math.sin(phaseRef.current * 0.72) * 2.35
    }
    if (hoistRef.current) {
      hoistRef.current.position.y = -1.28 - (Math.sin(phaseRef.current * 1.1) + 1) * 0.32
    }
  })

  return (
    <group>
      {[-2.9, 2.9].map((x) => (
        <group key={x} position={[x, 1.65, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.25, 3.3, 0.25]} />
            <IndustrialMaterial material={material} color="#475569" metalness={0.82} />
          </mesh>
          <mesh position={[0, -1.62, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.12, 0.7]} />
            <IndustrialMaterial material={material} color="#334155" metalness={0.6} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 3.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.1, 0.28, 0.32]} />
        <IndustrialMaterial material={material} />
      </mesh>
      <mesh position={[0, 3.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.3, 0.08, 0.42]} />
        <IndustrialMaterial material={material} color="#64748b" metalness={0.95} roughness={0.2} />
      </mesh>

      <group ref={trolleyRef} position={[0, 3.15, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.42, 0.72]} />
          <IndustrialMaterial material={material} color="#f59e0b" />
        </mesh>
        <mesh position={[0, -0.08, 0.39]}>
          <boxGeometry args={[0.44, 0.16, 0.04]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
        <mesh position={[0, -0.67, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 1.2, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
        </mesh>
        <group ref={hoistRef} position={[0, -1.28, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.16, 0.18]} />
            <IndustrialMaterial material={material} color="#f8fafc" metalness={0.8} />
          </mesh>
          <mesh position={[0, -0.2, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.15, 0.035, 10, 24, Math.PI * 1.45]} />
            <IndustrialMaterial material={material} color="#e2e8f0" metalness={0.95} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

export function ConveyorModel({ material, motion }: FactoryObjectProps) {
  const stripeRefs = useRef<THREE.Mesh[]>([])
  const phaseRef = useMotionClock(motion)

  useFrame(() => {
    const offset = (phaseRef.current * 0.65) % 0.52
    stripeRefs.current.forEach((stripe, index) => {
      stripe.position.x = -2.1 + index * 0.52 + offset
    })
  })

  return (
    <group>
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.8, 0.14, 0.95]} />
        <IndustrialMaterial material={material} color="#1f2937" roughness={0.94} />
      </mesh>
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.9, 0.16, 1.04]} />
        <IndustrialMaterial material={material} color="#3f3f46" metalness={0.6} />
      </mesh>
      {Array.from({ length: 10 }).map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            if (node) stripeRefs.current[index] = node
          }}
          position={[-2.1 + index * 0.52, 0.8, 0]}
          rotation={[0, Math.PI / 4, 0]}
        >
          <boxGeometry args={[0.22, 0.025, 0.68]} />
          <meshBasicMaterial color="#fbbf24" />
        </mesh>
      ))}
      {[-2, 0, 2].map((x) => (
        <group key={x} position={[x, 0.34, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.1, 0.7, 0.1]} />
            <IndustrialMaterial material={material} color="#64748b" metalness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function MachineModel({ material }: Pick<FactoryObjectProps, 'material'>) {
  return (
    <group>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 1.7, 1.25]} />
        <IndustrialMaterial material={material} />
      </mesh>
      <mesh position={[0, 1.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.14, 1.35]} />
        <IndustrialMaterial material={material} color="#334155" metalness={0.8} />
      </mesh>
      <mesh position={[0, 1.08, 0.64]}>
        <boxGeometry args={[0.92, 0.52, 0.035]} />
        <meshStandardMaterial color="#0f172a" emissive="#0284c7" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.62, 0.72, 0.64]}>
        <boxGeometry args={[0.22, 0.8, 0.04]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {[0.35, 1.05].map((y, index) => (
        <mesh key={y} position={[0.62, y, 0.66]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={index === 0 ? '#22c55e' : '#f59e0b'} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[2.1, 0.1, 1.5]} />
        <IndustrialMaterial material={material} color="#334155" metalness={0.7} />
      </mesh>
    </group>
  )
}

export function PalletModel({ material }: Pick<FactoryObjectProps, 'material'>) {
  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.16, 1.05]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.9} />
      </mesh>
      {[-0.46, 0.46].map((x) =>
        [-0.38, 0, 0.38].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.14, z]} castShadow>
            <boxGeometry args={[0.18, 0.14, 0.18]} />
            <meshStandardMaterial color="#71431f" roughness={1} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.9, 0.88]} />
        <IndustrialMaterial material={material} color="#ca8a04" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.62, 0.445]}>
        <boxGeometry args={[0.44, 0.22, 0.01]} />
        <meshBasicMaterial color="#fef3c7" />
      </mesh>
    </group>
  )
}
