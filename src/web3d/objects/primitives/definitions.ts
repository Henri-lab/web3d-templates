import { defineObject } from '../../core'
import { DEFAULT_MATERIAL } from '../../systems/materials'
import { PrimitiveObject } from './PrimitiveObject'

export const primitiveObjectDefinitions = [
  defineObject({
    kind: 'box',
    label: '立方体',
    category: '基础几何',
    icon: '◼',
    renderer: PrimitiveObject,
    material: DEFAULT_MATERIAL,
    collision: { enabled: true, size: [1, 1, 1] },
    position: [0, 0.5, 0],
  }),
  defineObject({
    kind: 'sphere',
    label: '球体',
    category: '基础几何',
    icon: '●',
    renderer: PrimitiveObject,
    material: { ...DEFAULT_MATERIAL, color: '#f97316' },
    collision: { enabled: true, size: [1.2, 1.2, 1.2] },
    position: [0, 0.6, 0],
  }),
  defineObject({
    kind: 'cylinder',
    label: '圆柱体',
    category: '基础几何',
    icon: '⬤',
    renderer: PrimitiveObject,
    material: { ...DEFAULT_MATERIAL, color: '#22d3ee' },
    collision: { enabled: true, size: [1.1, 1.5, 1.1] },
    position: [0, 0.75, 0],
  }),
  defineObject({
    kind: 'cone',
    label: '圆锥体',
    category: '基础几何',
    icon: '▲',
    renderer: PrimitiveObject,
    material: { ...DEFAULT_MATERIAL, color: '#a78bfa' },
    collision: { enabled: true, size: [1.3, 1.5, 1.3] },
    position: [0, 0.75, 0],
  }),
  defineObject({
    kind: 'torus',
    label: '圆环体',
    category: '基础几何',
    icon: '◎',
    renderer: PrimitiveObject,
    material: { ...DEFAULT_MATERIAL, color: '#fb7185' },
    collision: { enabled: true, size: [1.4, 0.4, 1.4] },
    position: [0, 1, 0],
  }),
]
