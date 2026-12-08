import { defineObject, type ObjectDefinition } from '@/web3d/core'
import { MATERIAL_PRESETS } from '@/web3d/systems/materials'
import { FactoryObjectRenderer } from './objects/FactoryObjectRenderer'

export const factoryObjectDefinitions: ObjectDefinition[] = [
  defineObject({
    kind: 'crane',
    label: '桥式起重机',
    category: '智能工厂',
    icon: '🏗️',
    renderer: FactoryObjectRenderer,
    material: MATERIAL_PRESETS[1].settings,
    collision: {
      enabled: true,
      size: [6.4, 0.6, 1],
      offset: [0, 3.3, 0],
    },
    position: [0, 0, 0],
    motion: { enabled: true, speed: 1 },
    tags: ['工厂', '机械', '动画'],
  }),
  defineObject({
    kind: 'conveyor',
    label: '输送带',
    category: '智能工厂',
    icon: '🛠️',
    renderer: FactoryObjectRenderer,
    material: MATERIAL_PRESETS[3].settings,
    collision: {
      enabled: true,
      size: [5, 0.9, 1.1],
      offset: [0, 0.45, 0],
    },
    position: [3, 0, -1.6],
    motion: { enabled: true, speed: 1 },
    tags: ['工厂', '物流', '动画'],
  }),
  defineObject({
    kind: 'machine',
    label: '加工设备',
    category: '智能工厂',
    icon: '⚙️',
    renderer: FactoryObjectRenderer,
    material: MATERIAL_PRESETS[0].settings,
    collision: {
      enabled: true,
      size: [2.1, 1.8, 1.5],
      offset: [0, 0.9, 0],
    },
    position: [-3.4, 0, -1.5],
    tags: ['工厂', '设备'],
  }),
  defineObject({
    kind: 'pallet',
    label: '托盘货箱',
    category: '智能工厂',
    icon: '📦',
    renderer: FactoryObjectRenderer,
    material: {
      ...MATERIAL_PRESETS[0].settings,
      color: '#a16207',
      metalness: 0,
      roughness: 0.82,
    },
    collision: {
      enabled: true,
      size: [1.3, 1.1, 1.1],
      offset: [0, 0.55, 0],
    },
    position: [2.3, 0, 1.7],
    tags: ['工厂', '物流'],
  }),
]
