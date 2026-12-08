import type { LightingPreset } from '../../core/types'

export const LIGHTING_PRESETS: LightingPreset[] = [
  {
    id: 'factory',
    label: '工业厂房',
    background: '#080d17',
    fog: { color: '#080d17', near: 20, far: 54 },
    ambient: { color: '#dbeafe', intensity: 0.32 },
    hemisphere: { sky: '#bae6fd', ground: '#0f172a', intensity: 1.4 },
    key: { color: '#fff7ed', intensity: 2.2, position: [8, 12, 6] },
    rim: { color: '#38bdf8', intensity: 1.1, position: [-9, 7, -8] },
    floor: '#111827',
    grid: { cell: '#334155', section: '#0e7490' },
  },
  {
    id: 'studio',
    label: '产品棚拍',
    background: '#0a0a0d',
    fog: { color: '#0a0a0d', near: 18, far: 46 },
    ambient: { color: '#f8fafc', intensity: 0.18 },
    hemisphere: { sky: '#ffffff', ground: '#111827', intensity: 0.7 },
    key: { color: '#ffffff', intensity: 3.2, position: [4, 8, 5] },
    rim: { color: '#a78bfa', intensity: 1.8, position: [-6, 4, -5] },
    floor: '#111216',
    grid: { cell: '#292b31', section: '#52525b' },
  },
  {
    id: 'dusk',
    label: '黄昏外场',
    background: '#11101a',
    fog: { color: '#191326', near: 16, far: 48 },
    ambient: { color: '#fbcfe8', intensity: 0.24 },
    hemisphere: { sky: '#fb923c', ground: '#111827', intensity: 0.9 },
    key: { color: '#fdba74', intensity: 2.1, position: [-8, 7, 4] },
    rim: { color: '#818cf8', intensity: 1.6, position: [8, 5, -6] },
    floor: '#15131d',
    grid: { cell: '#3a2f47', section: '#7c3aed' },
  },
  {
    id: 'neutral',
    label: '中性校验',
    background: '#0d1117',
    fog: { color: '#0d1117', near: 24, far: 64 },
    ambient: { color: '#e5e7eb', intensity: 0.5 },
    hemisphere: { sky: '#e5e7eb', ground: '#1f2937', intensity: 1.1 },
    key: { color: '#f8fafc', intensity: 2.4, position: [6, 10, 8] },
    rim: { color: '#94a3b8', intensity: 0.8, position: [-7, 6, -7] },
    floor: '#141a22',
    grid: { cell: '#334155', section: '#64748b' },
  },
]

export function getLightingPreset(id: string) {
  return LIGHTING_PRESETS.find((preset) => preset.id === id) ?? LIGHTING_PRESETS[0]
}
