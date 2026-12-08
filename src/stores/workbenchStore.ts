import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type {
  Measurement,
  ObjectMaterialSettings,
  SceneObjectData,
  Vec3,
  WorkbenchSnapshot,
  WorkbenchTool,
} from '@/types'
import { createId } from '@/web3d/core'
import { DEFAULT_MODULE_ID, web3dRegistry } from '@/web3d'
import { getMaterialPreset } from '@/web3d/systems/materials'
import { createMeasurement, snapGroundPoint } from '@/web3d/systems/measurement'

const initialScene = web3dRegistry.createScene(DEFAULT_MODULE_ID)

interface WorkbenchStore {
  activeModuleId: string
  sceneName: string
  objects: SceneObjectData[]
  measurements: Measurement[]
  selectedId: string | null
  tool: WorkbenchTool
  isPlaying: boolean
  playbackSpeed: number
  gridVisible: boolean
  snapEnabled: boolean
  snapStep: number
  pendingMeasurement: Vec3 | null
  quality: 'low' | 'medium' | 'high'
  lightingPresetId: string
  cameraPresetId: string

  setSceneName: (name: string) => void
  setTool: (tool: WorkbenchTool) => void
  selectObject: (id: string | null) => void
  setActiveModule: (moduleId: string) => void
  addObject: (kind: string) => void
  duplicateSelected: () => void
  removeSelected: () => void
  toggleVisibility: (id: string) => void
  renameObject: (id: string, name: string) => void
  updateTransform: (
    id: string,
    patch: Partial<Pick<SceneObjectData, 'position' | 'rotation' | 'scale'>>,
  ) => void
  updateMaterial: (id: string, patch: Partial<ObjectMaterialSettings>) => void
  applyMaterialPreset: (id: string, presetId: string) => void
  updateMotion: (id: string, patch: Partial<SceneObjectData['motion']>) => void
  setMeasurementPoint: (point: Vec3) => void
  clearMeasurements: () => void
  togglePlaying: () => void
  setPlaybackSpeed: (speed: number) => void
  toggleGrid: () => void
  toggleSnap: () => void
  setSnapStep: (step: number) => void
  setQuality: (quality: 'low' | 'medium' | 'high') => void
  setLightingPreset: (presetId: string) => void
  setCameraPreset: (presetId: string) => void
  resetActiveModule: () => void
  clearScene: () => void
  loadSnapshot: (snapshot: WorkbenchSnapshot) => void
  getSnapshot: () => WorkbenchSnapshot
}

function nextName(objects: SceneObjectData[], kind: string) {
  const definition = web3dRegistry.getObjectDefinition(kind)
  const label = definition?.label ?? kind
  const count = objects.filter((object) => object.kind === kind).length
  return `${label} ${String(count + 1).padStart(2, '0')}`
}

function nextPosition(objects: SceneObjectData[], kind: string): Vec3 {
  const definition = web3dRegistry.getObjectDefinition(kind)
  const sample = definition?.create()
  const baseY = sample?.position[1] ?? 0
  const count = objects.filter((object) => object.kind === kind).length
  return [-4 + (count % 6) * 1.55, baseY, 4 + Math.floor(count / 6) * 1.6]
}

function loadModuleState(moduleId: string) {
  const scene = web3dRegistry.createScene(moduleId)
  return {
    activeModuleId: moduleId,
    sceneName: scene.name,
    objects: scene.objects,
    measurements: [],
    selectedId: scene.objects[0]?.id ?? null,
    pendingMeasurement: null,
    tool: 'translate' as const,
    lightingPresetId: scene.lightingPreset,
    cameraPresetId: scene.cameraPreset,
  }
}

export const useWorkbenchStore = create<WorkbenchStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...loadModuleState(DEFAULT_MODULE_ID),
        isPlaying: true,
        playbackSpeed: 1,
        gridVisible: true,
        snapEnabled: true,
        snapStep: 0.1,
        quality: 'high',
        lightingPresetId: initialScene.lightingPreset,
        cameraPresetId: initialScene.cameraPreset,

        setSceneName: (sceneName) => set({ sceneName }),
        setTool: (tool) =>
          set({
            tool,
            pendingMeasurement: tool === 'measure' ? get().pendingMeasurement : null,
          }),
        selectObject: (selectedId) => set({ selectedId }),

        setActiveModule: (moduleId) => set(loadModuleState(moduleId)),

        addObject: (kind) => {
          const definition = web3dRegistry.getObjectDefinition(kind)
          if (!definition) return
          const objects = get().objects
          const next = definition.create({
            name: nextName(objects, kind),
            position: nextPosition(objects, kind),
          })
          set({
            objects: [...objects, next],
            selectedId: next.id,
            tool: 'translate',
          })
        },

        duplicateSelected: () => {
          const { objects, selectedId } = get()
          const source = objects.find((object) => object.id === selectedId)
          if (!source) return

          const definition = web3dRegistry.getObjectDefinition(source.kind)
          if (!definition) return
          const copy = definition.create({
            ...source,
            id: createId(source.kind),
            name: `${source.name} 副本`,
            position: [source.position[0] + 0.8, source.position[1], source.position[2] + 0.8],
          })
          set({ objects: [...objects, copy], selectedId: copy.id })
        },

        removeSelected: () => {
          const { objects, selectedId } = get()
          if (!selectedId) return
          set({
            objects: objects.filter((object) => object.id !== selectedId),
            selectedId: null,
          })
        },

        toggleVisibility: (id) =>
          set((state) => ({
            objects: state.objects.map((object) =>
              object.id === id ? { ...object, visible: !object.visible } : object,
            ),
          })),

        renameObject: (id, name) =>
          set((state) => ({
            objects: state.objects.map((object) =>
              object.id === id ? { ...object, name } : object,
            ),
          })),

        updateTransform: (id, patch) =>
          set((state) => ({
            objects: state.objects.map((object) =>
              object.id === id ? { ...object, ...patch } : object,
            ),
          })),

        updateMaterial: (id, patch) =>
          set((state) => ({
            objects: state.objects.map((object) =>
              object.id === id
                ? { ...object, material: { ...object.material, ...patch } }
                : object,
            ),
          })),

        applyMaterialPreset: (id, presetId) => {
          const preset = getMaterialPreset(presetId)
          if (preset) get().updateMaterial(id, preset.settings)
        },

        updateMotion: (id, patch) =>
          set((state) => ({
            objects: state.objects.map((object) =>
              object.id === id
                ? { ...object, motion: { ...object.motion, ...patch } }
                : object,
            ),
          })),

        setMeasurementPoint: (point) => {
          const { pendingMeasurement, snapEnabled, snapStep, measurements } = get()
          const snapped = snapGroundPoint(point, snapEnabled, snapStep)
          if (!pendingMeasurement) {
            set({ pendingMeasurement: snapped })
            return
          }
          set({
            pendingMeasurement: null,
            measurements: [
              ...measurements,
              createMeasurement(pendingMeasurement, snapped),
            ],
          })
        },

        clearMeasurements: () => set({ measurements: [], pendingMeasurement: null }),
        togglePlaying: () => set({ isPlaying: !get().isPlaying }),
        setPlaybackSpeed: (playbackSpeed) => set({ playbackSpeed }),
        toggleGrid: () => set({ gridVisible: !get().gridVisible }),
        toggleSnap: () => set({ snapEnabled: !get().snapEnabled }),
        setSnapStep: (snapStep) => set({ snapStep }),
        setQuality: (quality) => set({ quality }),
        setLightingPreset: (lightingPresetId) => set({ lightingPresetId }),
        setCameraPreset: (cameraPresetId) => set({ cameraPresetId }),

        resetActiveModule: () => set(loadModuleState(get().activeModuleId)),
        clearScene: () =>
          set({
            objects: [],
            measurements: [],
            selectedId: null,
            pendingMeasurement: null,
          }),

        loadSnapshot: (snapshot) => {
          if (snapshot.version !== 2 || !Array.isArray(snapshot.objects)) {
            throw new Error('仅支持版本 2 的工作台场景文件')
          }
          if (!web3dRegistry.getModule(snapshot.activeModuleId)) {
            throw new Error(`场景模块不存在：${snapshot.activeModuleId}`)
          }
          set({
            activeModuleId: snapshot.activeModuleId,
            sceneName: snapshot.sceneName || '未命名场景',
            objects: snapshot.objects,
            measurements: snapshot.measurements ?? [],
            selectedId: snapshot.objects[0]?.id ?? null,
            gridVisible: snapshot.gridVisible ?? true,
            snapEnabled: snapshot.snapEnabled ?? true,
            snapStep: snapshot.snapStep ?? 0.1,
            quality: snapshot.quality ?? 'high',
            lightingPresetId: snapshot.lightingPresetId ?? 'factory',
            cameraPresetId: snapshot.cameraPresetId ?? 'isometric',
            pendingMeasurement: null,
            tool: 'translate',
          })
        },

        getSnapshot: () => {
          const state = get()
          return {
            version: 2,
            activeModuleId: state.activeModuleId,
            sceneName: state.sceneName,
            quality: state.quality,
            lightingPresetId: state.lightingPresetId,
            cameraPresetId: state.cameraPresetId,
            gridVisible: state.gridVisible,
            snapEnabled: state.snapEnabled,
            snapStep: state.snapStep,
            objects: state.objects,
            measurements: state.measurements,
          }
        },
      }),
      {
        name: 'web3d-scene-workbench-v2',
        version: 2,
        merge: (persisted, current) => {
          const saved = persisted as Partial<WorkbenchStore>
          const objects = saved.objects ?? current.objects
          const activeModuleId =
            saved.activeModuleId && web3dRegistry.getModule(saved.activeModuleId)
              ? saved.activeModuleId
              : current.activeModuleId
          const selectedId =
            saved.selectedId && objects.some((object) => object.id === saved.selectedId)
              ? saved.selectedId
              : (objects[0]?.id ?? null)

          return {
            ...current,
            ...saved,
            activeModuleId,
            objects,
            selectedId,
          }
        },
      },
    ),
    { name: 'Web3D Scene Workbench' },
  ),
)
