import type { SceneModuleDefinition } from '@/types'
import { MATERIAL_PRESETS } from '@/web3d/systems/materials'

export const productShowcaseModule: SceneModuleDefinition = {
  id: 'product-showcase',
  name: '产品展示',
  description: '棚拍灯光、展台、基础几何与材质测试，用来验证非工厂类需求。',
  icon: '💎',
  order: 20,
  createScene: ({ createObject }) => ({
    name: '产品展示 / 棚拍台',
    lightingPreset: 'studio',
    cameraPreset: 'front',
    objects: [
      createObject('cylinder', {
        id: 'showcase-pedestal',
        name: '金属展台',
        position: [0, 0.25, 0],
        scale: [1.3, 0.7, 1.3],
        material: MATERIAL_PRESETS[0].settings,
      }),
      createObject('sphere', {
        id: 'showcase-hero',
        name: '主展示球体',
        position: [0, 1.55, 0],
        scale: [1.25, 1.25, 1.25],
        material: MATERIAL_PRESETS[4].settings,
        collision: { enabled: false, size: [1.5, 1.5, 1.5] },
      }),
      createObject('torus', {
        id: 'showcase-orbit',
        name: '装饰环',
        position: [0, 1.55, 0],
        rotation: [Math.PI / 2.8, 0, Math.PI / 5],
        scale: [2.1, 2.1, 2.1],
        material: MATERIAL_PRESETS[5].settings,
        collision: { enabled: false, size: [1.4, 1.4, 1.4] },
      }),
      createObject('box', {
        id: 'showcase-backdrop',
        name: '展陈背板',
        position: [-3, 1.6, -2.6],
        rotation: [0, Math.PI / 5, 0],
        scale: [4.8, 3.2, 0.15],
        material: {
          ...MATERIAL_PRESETS[2].settings,
          color: '#25252d',
        },
      }),
    ],
  }),
}

export default productShowcaseModule
