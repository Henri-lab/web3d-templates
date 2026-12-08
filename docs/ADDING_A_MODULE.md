# 新增业务模块

模块使用 Vite 约定式自动发现。生成后不需要修改公共工作台布局，也不需要手工维护模块导入列表。

## 1. 生成模块

```bash
npm run create:module -- client-project
```

命令会创建 `src/modules/client-project/index.ts`，并自动出现在工作台的场景模块列表中。

## 2. 实现专属对象（可选）

对象渲染器只接收公共数据：

```tsx
import type { ObjectRendererProps } from '@/types'

export function ClientObject({ data }: ObjectRendererProps) {
  return (
    <mesh castShadow position={[0, 0.5, 0]}>
      <boxGeometry />
      <meshStandardMaterial
        color={data.material.color}
        metalness={data.material.metalness}
        roughness={data.material.roughness}
      />
    </mesh>
  )
}
```

## 3. 通过 defineObject 注册对象

```ts
import { defineObject } from '@/web3d/core'
import { DEFAULT_MATERIAL } from '@/web3d/systems/materials'
import { ClientObject } from './objects/ClientObject'

export const clientObjects = [
  defineObject({
    kind: 'client-machine',
    label: '客户设备',
    category: '客户模块',
    icon: '▣',
    renderer: ClientObject,
    material: DEFAULT_MATERIAL,
    collision: { enabled: true, size: [1, 1, 1] },
  }),
]
```

## 4. 实现场景模块

```ts
import type { SceneModuleDefinition } from '@/types'
import { clientObjects } from './objectDefinitions'

export const clientModule: SceneModuleDefinition = {
  id: 'client-project',
  name: '客户项目',
  description: '客户需求场景',
  icon: '🧩',
  objectDefinitions: clientObjects,
  createScene: ({ createObject }) => ({
    name: '客户项目 / 初始场景',
    lightingPreset: 'studio',
    cameraPreset: 'front',
    objects: [
      createObject('client-machine', {
        name: '设备 A',
        position: [0, 0, 0],
      }),
    ],
  }),
}
```

工作台会自动发现模块，并允许使用该模块注册的对象，以及所有内置对象和公共工具。模块专属对象只会在当前模块的对象库中出现。

## 5. 验证

```bash
npm test
npm run build
```

至少验证模块切换、对象新增、材质编辑、测距、动画开关和碰撞诊断。
