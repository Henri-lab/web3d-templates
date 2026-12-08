import { useRef, type ReactElement } from 'react'
import { TransformControls } from '@react-three/drei'
import * as THREE from 'three'
import { useWorkbenchStore } from '@/stores'
import type { SceneObjectData } from '@/types'
import { web3dRegistry } from '@/web3d'

export function SceneObjectVisual({ data }: { data: SceneObjectData }) {
  const definition = web3dRegistry.getObjectDefinition(data.kind)
  if (!definition) {
    return (
      <mesh castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ef4444" wireframe />
      </mesh>
    )
  }

  const Renderer = definition.renderer
  return <Renderer data={data} />
}

export function TransformableSceneObject({
  data,
  colliding = false,
  selectionColor = '#22d3ee',
  collisionColor = '#f87171',
}: {
  data: SceneObjectData
  colliding?: boolean
  selectionColor?: string
  collisionColor?: string
}) {
  const groupRef = useRef<THREE.Group>(null)
  const selectedId = useWorkbenchStore((state) => state.selectedId)
  const tool = useWorkbenchStore((state) => state.tool)
  const snapEnabled = useWorkbenchStore((state) => state.snapEnabled)
  const snapStep = useWorkbenchStore((state) => state.snapStep)
  const selectObject = useWorkbenchStore((state) => state.selectObject)
  const updateTransform = useWorkbenchStore((state) => state.updateTransform)
  const selected = selectedId === data.id
  const transformMode =
    tool === 'rotate' ? 'rotate' : tool === 'scale' ? 'scale' : 'translate'
  const controlEnabled = selected && tool !== 'measure' && tool !== 'select' && !data.locked

  const syncTransform = () => {
    const object = groupRef.current
    if (!object) return
    updateTransform(data.id, {
      position: [object.position.x, object.position.y, object.position.z],
      rotation: [object.rotation.x, object.rotation.y, object.rotation.z],
      scale: [object.scale.x, object.scale.y, object.scale.z],
    })
  }

  const collisionDiameter = Math.max(
    1,
    ...data.collision.size.map((size, index) => size * Math.abs(data.scale[index])),
  )

  const content = (
    <group
      ref={groupRef}
      name={data.name}
      position={data.position}
      rotation={data.rotation}
      scale={data.scale}
      onClick={(event) => {
        event.stopPropagation()
        if (tool !== 'measure') selectObject(data.id)
      }}
      onPointerOver={(event) => {
        if (tool !== 'measure') {
          event.stopPropagation()
          document.body.style.cursor = 'pointer'
        }
      }}
      onPointerOut={() => {
        document.body.style.cursor = ''
      }}
    >
      <SceneObjectVisual data={data} />
      {(selected || colliding) && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[collisionDiameter * 0.52, collisionDiameter * 0.55, 64]}
          />
          <meshBasicMaterial
            color={colliding ? collisionColor : selectionColor}
            transparent
            opacity={0.86}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  )

  if (!controlEnabled) return content

  return (
    <TransformControlsBridge
      mode={transformMode}
      snapEnabled={snapEnabled}
      snapStep={snapStep}
      onChange={syncTransform}
    >
      {content}
    </TransformControlsBridge>
  )
}

function TransformControlsBridge({
  children,
  mode,
  snapEnabled,
  snapStep,
  onChange,
}: {
  children: ReactElement
  mode: 'translate' | 'rotate' | 'scale'
  snapEnabled: boolean
  snapStep: number
  onChange: () => void
}) {
  return (
    <TransformControls
      mode={mode}
      translationSnap={snapEnabled ? snapStep : null}
      rotationSnap={snapEnabled ? Math.PI / 12 : null}
      scaleSnap={snapEnabled ? 0.05 : null}
      onObjectChange={onChange}
      onMouseUp={onChange}
    >
      {children}
    </TransformControls>
  )
}
