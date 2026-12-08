import type { CameraPreset } from '../../core/types'

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'isometric',
    label: '等轴总览',
    position: [8.5, 6.5, 10.5],
    target: [0, 1, 0],
    fov: 46,
  },
  {
    id: 'front',
    label: '正面',
    position: [0, 3.5, 13],
    target: [0, 1.3, 0],
    fov: 42,
  },
  {
    id: 'top',
    label: '俯视',
    position: [0, 16, 0.001],
    target: [0, 0, 0],
    fov: 40,
  },
  {
    id: 'close',
    label: '近景',
    position: [5.5, 3.2, 6.2],
    target: [0, 1.4, 0],
    fov: 52,
  },
]

export function getCameraPreset(id: string) {
  return CAMERA_PRESETS.find((preset) => preset.id === id) ?? CAMERA_PRESETS[0]
}
