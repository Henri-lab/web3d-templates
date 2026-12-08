import { Canvas } from '@react-three/fiber'
import { PointerLookAt } from '@/web3d'

export interface PointerLookModelConfig {
  enabled: boolean
  source?: 'window' | 'canvas'
  headYawDeg?: number
  headPitchDeg?: number
  eyeYawDeg?: number
  eyePitchDeg?: number
  damping?: number
}

export interface PointerLookModelColors {
  accent: string
  accentSoft: string
  surface: string
  dark: string
  light: string
}

function toRadians(value: number) {
  return (value * Math.PI) / 180
}

function ProductCharacter({
  pointerLook,
  colors,
}: {
  pointerLook: PointerLookModelConfig
  colors: PointerLookModelColors
}) {
  const headYaw = toRadians(pointerLook.headYawDeg ?? 22)
  const headPitch = toRadians(pointerLook.headPitchDeg ?? 12)
  const eyeYaw = toRadians(pointerLook.eyeYawDeg ?? 8)
  const eyePitch = toRadians(pointerLook.eyePitchDeg ?? 5)
  const damping = pointerLook.damping ?? 9

  return (
    <group position={[0, -0.48, 0]} rotation={[0.03, 0, 0]}>
      <mesh position={[0, -0.82, -0.04]}>
        <cylinderGeometry args={[0.38, 0.54, 0.7, 48]} />
        <meshStandardMaterial
          color={colors.dark}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      <mesh position={[0, -1.18, -0.03]} scale={[1, 0.24, 0.72]}>
        <sphereGeometry args={[1.12, 64, 32]} />
        <meshPhysicalMaterial
          color={colors.surface}
          metalness={0.72}
          roughness={0.25}
          clearcoat={0.7}
          clearcoatRoughness={0.28}
        />
      </mesh>

      <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.055, 20, 96]} />
        <meshStandardMaterial
          color={colors.accent}
          emissive={colors.accent}
          emissiveIntensity={0.45}
          metalness={0.72}
          roughness={0.22}
        />
      </mesh>

      <PointerLookAt
        enabled={pointerLook.enabled}
        source={pointerLook.source}
        pivot={[0, 0.24, 0]}
        maxYaw={headYaw}
        maxPitch={headPitch}
        damping={damping}
      >
        <mesh scale={[0.9, 1, 0.82]}>
          <sphereGeometry args={[0.96, 80, 64]} />
          <meshPhysicalMaterial
            color={colors.surface}
            metalness={0.68}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.18}
          />
        </mesh>

        <mesh position={[0, 0.01, 0.69]} scale={[0.68, 0.47, 0.16]}>
          <sphereGeometry args={[1, 64, 48]} />
          <meshPhysicalMaterial
            color={colors.dark}
            metalness={0.9}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>

        <mesh position={[0, -0.2, 0.79]}>
          <boxGeometry args={[0.32, 0.018, 0.025]} />
          <meshBasicMaterial color={colors.accentSoft} />
        </mesh>

        <PointerLookAt
          enabled={pointerLook.enabled}
          source={pointerLook.source}
          pivot={[0, 0.06, 0.82]}
          maxYaw={eyeYaw}
          maxPitch={eyePitch}
          damping={damping * 1.45}
        >
          {[-0.22, 0.22].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh>
                <circleGeometry args={[0.072, 40]} />
                <meshBasicMaterial color={colors.accent} />
              </mesh>
              <mesh position={[0, 0, 0.006]}>
                <circleGeometry args={[0.03, 32]} />
                <meshBasicMaterial color={colors.light} />
              </mesh>
            </group>
          ))}
        </PointerLookAt>

        {[-0.88, 0.88].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.19, 0.045, 18, 48]} />
            <meshStandardMaterial
              color={colors.accent}
              metalness={0.8}
              roughness={0.18}
            />
          </mesh>
        ))}
      </PointerLookAt>
    </group>
  )
}

function ProductScene({
  pointerLook,
  colors,
}: {
  pointerLook: PointerLookModelConfig
  colors: PointerLookModelColors
}) {
  return (
    <>
      <ambientLight intensity={1.15} color={colors.light} />
      <directionalLight position={[3, 4, 5]} intensity={2.5} color={colors.light} />
      <pointLight
        position={[-2.6, 1.8, 2.4]}
        intensity={7}
        distance={8}
        color={colors.accent}
      />
      <pointLight
        position={[2.6, -0.4, 1.5]}
        intensity={4}
        distance={6}
        color={colors.accentSoft}
      />
      <ProductCharacter pointerLook={pointerLook} colors={colors} />
    </>
  )
}

export function PointerLookProductModel({
  pointerLook,
  colors,
}: {
  pointerLook: PointerLookModelConfig
  colors: PointerLookModelColors
}) {
  return (
    <Canvas
      className="launch-product-canvas"
      style={{ pointerEvents: 'none' }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 5.4], fov: 32, near: 0.1, far: 30 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      }}
    >
      <ProductScene pointerLook={pointerLook} colors={colors} />
    </Canvas>
  )
}

