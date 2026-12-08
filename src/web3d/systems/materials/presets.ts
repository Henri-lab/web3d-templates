import type { MaterialPreset, ObjectMaterialSettings } from '../../core/types'

export const DEFAULT_MATERIAL: ObjectMaterialSettings = {
  color: '#7dd3fc',
  metalness: 0.25,
  roughness: 0.42,
  emissive: '#000000',
  emissiveIntensity: 0,
  opacity: 1,
}

export const MATERIAL_PRESETS: MaterialPreset[] = [
  {
    id: 'steel',
    label: '拉丝钢',
    settings: {
      color: '#9ca3af',
      metalness: 0.92,
      roughness: 0.28,
      emissive: '#000000',
      emissiveIntensity: 0,
      opacity: 1,
    },
  },
  {
    id: 'safety-yellow',
    label: '安全黄',
    settings: {
      color: '#f5b700',
      metalness: 0.55,
      roughness: 0.36,
      emissive: '#5b3b00',
      emissiveIntensity: 0.08,
      opacity: 1,
    },
  },
  {
    id: 'concrete',
    label: '混凝土',
    settings: {
      color: '#7c7d82',
      metalness: 0,
      roughness: 0.96,
      emissive: '#000000',
      emissiveIntensity: 0,
      opacity: 1,
    },
  },
  {
    id: 'rubber',
    label: '工业橡胶',
    settings: {
      color: '#1f2937',
      metalness: 0,
      roughness: 0.88,
      emissive: '#000000',
      emissiveIntensity: 0,
      opacity: 1,
    },
  },
  {
    id: 'glass',
    label: '安全玻璃',
    settings: {
      color: '#7dd3fc',
      metalness: 0,
      roughness: 0.06,
      emissive: '#000000',
      emissiveIntensity: 0,
      opacity: 0.38,
    },
  },
  {
    id: 'signal-blue',
    label: '信号蓝',
    settings: {
      color: '#38bdf8',
      metalness: 0.2,
      roughness: 0.22,
      emissive: '#0284c7',
      emissiveIntensity: 0.75,
      opacity: 1,
    },
  },
]

export function getMaterialPreset(id: string) {
  return MATERIAL_PRESETS.find((preset) => preset.id === id)
}
