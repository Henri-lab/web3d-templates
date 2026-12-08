import type { ThreeEvent } from '@react-three/fiber'
import { Canvas } from '@react-three/fiber'
import {
  GizmoHelper,
  GizmoViewport,
  Grid,
  Html,
  Line,
} from '@react-three/drei'
import * as THREE from 'three'
import { useWorkbenchStore } from '@/stores'
import type { LightingPreset, Measurement, Vec3 } from '@/types'
import { useTheme, type ThemeTokens } from '@/design-system'
import { CameraPresetRig, getCameraPreset } from '@/web3d/systems/camera'
import { findCollisions, getCollidingIds } from '@/web3d/systems/collision'
import { getLightingPreset, SceneLighting } from '@/web3d/systems/lighting'
import { MotionClockProvider } from '@/web3d/systems/motion'
import { TransformableSceneObject } from './SceneObjectView'

function MeasurementLabel({
  measurement,
  index,
  color,
}: {
  measurement: Measurement
  index: number
  color: string
}) {
  const middle: Vec3 = [
    (measurement.start[0] + measurement.end[0]) / 2,
    0.08,
    (measurement.start[2] + measurement.end[2]) / 2,
  ]

  return (
    <group>
      <Line
        points={[measurement.start, measurement.end]}
        color={color}
        lineWidth={2.5}
        dashed={false}
      />
      {[measurement.start, measurement.end].map((point, pointIndex) => (
        <mesh key={pointIndex} position={point}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
      <Html position={middle} center style={{ pointerEvents: 'none' }}>
        <div className="measurement-label">
          M{String(index + 1).padStart(2, '0')} · {measurement.distance.toFixed(2)} m
        </div>
      </Html>
    </group>
  )
}

function MeasurementLayer({
  accentColor,
  warningColor,
}: {
  accentColor: string
  warningColor: string
}) {
  const measurements = useWorkbenchStore((state) => state.measurements)
  const pending = useWorkbenchStore((state) => state.pendingMeasurement)

  return (
    <>
      {measurements.map((measurement, index) => (
        <MeasurementLabel
          key={measurement.id}
          measurement={measurement}
          index={index}
          color={accentColor}
        />
      ))}
      {pending && (
        <mesh position={pending}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={warningColor} />
        </mesh>
      )}
    </>
  )
}

function FactoryFloor({ lighting }: { lighting: LightingPreset }) {
  const tool = useWorkbenchStore((state) => state.tool)
  const gridVisible = useWorkbenchStore((state) => state.gridVisible)
  const setMeasurementPoint = useWorkbenchStore((state) => state.setMeasurementPoint)
  const selectObject = useWorkbenchStore((state) => state.selectObject)

  const handleGroundClick = (event: ThreeEvent<MouseEvent>) => {
    if (tool !== 'measure' || event.button !== 0) return
    event.stopPropagation()
    setMeasurementPoint([event.point.x, 0, event.point.z])
  }

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerDown={handleGroundClick}
        onClick={() => {
          if (tool !== 'measure') selectObject(null)
        }}
        onPointerOver={() => {
          document.body.style.cursor = tool === 'measure' ? 'crosshair' : ''
        }}
        onPointerOut={() => {
          document.body.style.cursor = ''
        }}
      >
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={lighting.floor} roughness={0.96} metalness={0.04} />
      </mesh>
      {gridVisible && (
        <Grid
          position={[0, 0.012, 0]}
          args={[60, 60]}
          cellSize={0.5}
          cellThickness={0.7}
          cellColor={lighting.grid.cell}
          sectionSize={5}
          sectionThickness={1.3}
          sectionColor={lighting.grid.section}
          fadeDistance={30}
          fadeStrength={1.6}
          infiniteGrid
        />
      )}
      <axesHelper args={[2.5]} position={[0, 0.025, 0]} />
    </>
  )
}

function SceneContent({
  collidingIds,
  tokens,
}: {
  collidingIds: Set<string>
  tokens: ThemeTokens
}) {
  const objects = useWorkbenchStore((state) => state.objects)
  const lightingPresetId = useWorkbenchStore((state) => state.lightingPresetId)
  const cameraPresetId = useWorkbenchStore((state) => state.cameraPresetId)
  const isPlaying = useWorkbenchStore((state) => state.isPlaying)
  const playbackSpeed = useWorkbenchStore((state) => state.playbackSpeed)
  const lighting = getLightingPreset(lightingPresetId)
  const camera = getCameraPreset(cameraPresetId)

  return (
    <MotionClockProvider isPlaying={isPlaying} speed={playbackSpeed}>
      <SceneLighting preset={lighting} />
      <FactoryFloor lighting={lighting} />
      {objects.filter((object) => object.visible).map((object) => (
        <TransformableSceneObject
          key={object.id}
          data={object}
          colliding={collidingIds.has(object.id)}
          selectionColor={tokens.color.accent.default}
          collisionColor={tokens.color.status.danger}
        />
      ))}
      <MeasurementLayer
        accentColor={tokens.color.accent.default}
        warningColor={tokens.color.status.warning}
      />
      <CameraPresetRig preset={camera} />
      <GizmoHelper alignment="bottom-right" margin={[76, 76]}>
        <GizmoViewport
          axisColors={[
            tokens.color.status.danger,
            tokens.color.status.success,
            tokens.color.status.info,
          ]}
          labelColor={tokens.color.text.primary}
        />
      </GizmoHelper>
    </MotionClockProvider>
  )
}

export function WorkbenchCanvas() {
  const quality = useWorkbenchStore((state) => state.quality)
  const objects = useWorkbenchStore((state) => state.objects)
  const cameraPresetId = useWorkbenchStore((state) => state.cameraPresetId)
  const { tokens } = useTheme()
  const selectObject = useWorkbenchStore((state) => state.selectObject)
  const camera = getCameraPreset(cameraPresetId)
  const collisions = findCollisions(objects)
  const collidingIds = getCollidingIds(collisions)
  const dpr: number | [number, number] =
    quality === 'low' ? 1 : quality === 'medium' ? [1, 1.5] : [1, 2]

  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ position: camera.position, fov: camera.fov, near: 0.1, far: 120 }}
      gl={{
        antialias: quality !== 'low',
        powerPreference: quality === 'low' ? 'low-power' : 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onPointerMissed={() => selectObject(null)}
    >
      <SceneContent collidingIds={collidingIds} tokens={tokens} />
    </Canvas>
  )
}
