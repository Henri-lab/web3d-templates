# Pointer Look

`PointerLookAt` 是一个可独立接入的 Three/R3F 模型追踪模块。它让被包裹的模型部件根据鼠标相对其屏幕锚点的位置产生 Yaw / Pitch 偏移，适合角色头部、眼睛、产品屏幕或独立机械部件。

## 使用

```tsx
<PointerLookAt
  enabled={config.headTracking}
  source="window"
  pivot={[0, 1.4, 0]}
  maxYaw={Math.PI / 9}
  maxPitch={Math.PI / 16}
  damping={9}
>
  <primitive object={headScene} />
</PointerLookAt>
```

多个部件可以分别配置。例如头部使用较大活动范围，眼睛使用更小、更快的追踪：

```tsx
<PointerLookAt enabled={enabled} maxYaw={0.38} maxPitch={0.2} damping={8}>
  <Head />
  <PointerLookAt enabled={enabled} maxYaw={0.14} maxPitch={0.08} damping={13}>
    <Eyes />
  </PointerLookAt>
</PointerLookAt>
```

## 配置

| 参数 | 作用 |
| --- | --- |
| `enabled` | 当前模型部件是否开启追踪 |
| `source` | `window` 追踪整页鼠标，`canvas` 只响应 Canvas 内部 |
| `pivot` | 旋转支点，通常放在脖子、头部中心或眼球中心 |
| `maxYaw / maxPitch` | 水平与垂直最大旋转范围 |
| `damping` | 跟随阻尼，越大越灵敏 |
| `invertX / invertY` | 修正不同模型坐标系方向 |

## 边界

- 旋转直接在 Three `Object3D` 上更新，不通过 React `setState`。
- 屏幕锚点来自模型世界坐标投影，因此即使模型不在 Canvas 正中心也能正确判断方向。
- 角度计算与帧率无关，并限制旋转范围。
- 不查询 DOM 类名或 ID，Canvas 通过 R3F 上下文取得。
- 模型可以只给头部开启，也可以让头部和眼睛叠加不同强度。

