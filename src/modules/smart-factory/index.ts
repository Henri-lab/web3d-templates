import type { SceneModuleDefinition } from '@/types'
import { MATERIAL_PRESETS } from '@/web3d/systems/materials'
import { factoryObjectDefinitions } from './objectDefinitions'

export const smartFactoryModule: SceneModuleDefinition = {
  id: 'smart-factory',
  name: '智能工厂',
  description: '总装线、桥式起重机、输送带、加工设备和物流托盘。',
  icon: '🏭',
  order: 10,
  objectDefinitions: factoryObjectDefinitions,
  createScene: ({ createObject }) => ({
    name: '智能工厂 / 总装线',
    lightingPreset: 'factory',
    cameraPreset: 'isometric',
    objects: [
      createObject('crane', {
        id: 'factory-crane',
        name: '总装线桥式起重机',
        position: [0, 0, 0],
      }),
      createObject('conveyor', {
        id: 'factory-conveyor',
        name: '上料输送带',
        position: [3.1, 0, 1.3],
        rotation: [0, Math.PI / 2, 0],
      }),
      createObject('machine', {
        id: 'factory-cnc',
        name: 'CNC 加工中心',
        position: [-3.8, 0, -1.7],
        rotation: [0, Math.PI / 2, 0],
      }),
      createObject('machine', {
        id: 'factory-robot-cell',
        name: '机器人工作单元',
        position: [5, 0, -3.1],
        rotation: [0, -Math.PI / 2, 0],
        material: {
          ...MATERIAL_PRESETS[5].settings,
          color: '#f97316',
          emissive: '#7c2d12',
        },
      }),
      createObject('pallet', {
        id: 'factory-pallet-a',
        name: '待检托盘',
        position: [1.7, 0, 2.5],
      }),
      createObject('pallet', {
        id: 'factory-pallet-b',
        name: '成品托盘',
        position: [-1.8, 0, 2.2],
        material: { ...MATERIAL_PRESETS[0].settings, color: '#ca8a04' },
      }),
    ],
  }),
}

export default smartFactoryModule
