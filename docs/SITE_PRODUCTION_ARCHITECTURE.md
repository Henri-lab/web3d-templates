# Site Production Architecture

## 目标

把高端官网当作“可组合的 Web 演示文稿”生产：

- 一个站点由页面配方组合完成，而不是从空项目开始搭。
- 页面区块、内容、主题、素材和运动配方独立演进。
- 同一个区块可以换布局变体、主题、文案和动效，持续产生新组合。
- UI、时间线、Three.js 机械运动、GLTF 模型动画和设计特效可以由不同运行时负责。
- 业务代码不直接依赖 GSAP、Framer Motion、Three 动画或 DOM 选择器。

## 分解维度

高级页面不能只按视觉组件拆分。一个可复用区块同时受以下维度影响：

```text
BlockDefinition   语义区块：Hero、产品叙事、特性、案例、CTA
├── variant       布局变体：editorial、split、full-bleed、sticky
├── content       内容槽：标题、媒体、产品数据、操作
├── theme         主题与品牌表现
├── motion        入场、滚动、悬停、转场和跨层运动
└── runtime       实际执行运动的 Adapter
```

稳定的复用单元是“语义区块定义”，不是某个已经拼好的固定页面。

```text
SiteRecipe
└── PageRecipe
    ├── themeId
    ├── runtimeProfileId
    └── BlockInstance[]
        ├── kind
        ├── variant
        ├── content
        └── motionPackId
```

`Scroll`、`Deck` 和 `Auto` 是一页的播放模式，共用同一套区块和运动声明。

## 分层

```text
foundation   Token、字体、颜色、材质、资产清单
primitives   运动原语、UI 原子组件、Three 对象、特效
blocks       Hero、产品展示、数据、案例墙、CTA 等语义区块
recipes      页面和整站组合
runtime      GSAP、Framer Motion、R3F、AnimationMixer、Galacean
production   脚手架、预览、素材替换、截图回归和性能门禁
```

依赖方向：

```text
recipes -> blocks -> primitives -> foundation
                         |
                         -> runtime adapters
```

业务区块只声明运动和注入目标，不导入具体动画库。

## 运动运行时矩阵

| 能力 | 首选实现 | 声明层职责 |
| --- | --- | --- |
| UI 状态动画 | Framer Motion / WAAPI | 进入、退场、共享元素、Presence |
| 时间线动画 | GSAP | 节奏、滚动联动、复杂序列 |
| Three.js 运动 | R3F `useFrame` / Three 时间线 | 机械循环、路径、Object3D 属性 |
| 模型动画 | Three AnimationMixer | GLTF Clip、状态切换 |
| 设计特效资源 | Galacean Effects | 粒子、图层和设计师 JSON |
| 原生端动画 | Reanimated | 手势和原生线程 |

Adapter 按能力实现，不要求所有运行时共享最低公分母 API。公共协议只负责：

- 目标和绑定。
- 时间、播放、暂停、跳转、取消。
- 生命周期与清理。
- Reduced Motion。
- 跨层编排和事件。

## 目标绑定

动画声明使用特性范围内的语义目标键。实际 DOM 或 Three 节点通过句柄注入：

```ts
const hero = useElementMotionTarget<HTMLElement>()

<h1 ref={hero.ref}>...</h1>
```

```ts
motion.play(heroEntrance, {
  hero: hero.target,
})
```

禁止在动画代码中使用：

- `querySelector` / `querySelectorAll`
- `getElementById`
- DOM 类名或 ID 作为业务定位协议
- 运行时改写 `innerHTML` 来创建文字动画节点

Three 目标同样通过对象句柄、部件映射或场景数据 ID 绑定。场景数据 ID 是数据协议，不是 DOM ID。

## Token 边界

1. 全局设计值写入 `tokens.json`。
2. 可复用运动语义写入 Motion Timing / Preset。
3. 单个模型参数写入对象定义或专用 Preset。
4. 当前对象位置、速度和业务状态留在场景/页面数据中。

硬编码并非全部塞进一个全局 Token 表。目标是把数值放到正确的命名边界，业务页面本身不出现时长、缓动、距离、延迟或颜色魔法数。

## 生产流程

```text
选择行业 Recipe
    -> 替换 Content / Assets
    -> 选择 Theme
    -> 组合 Block variants
    -> 选择 MotionPack
    -> 选择 RuntimeProfile
    -> 自动预览 Web / Mobile / Reduced Motion
    -> 导出客户项目
```

初期使用 TypeScript 配置和 CLI，不先开发可视化编辑器。只有真实接单流程证明需要时，才增加在线编辑能力。

## 实施阶段

1. 扩展 Motion Token、解析器和站点 Block / PageRecipe 协议。
2. 建立可注入 Motion Runtime 和 Fake Adapter 测试。
3. 用 GSAP Adapter 迁移一个真实 UI 页面，验证入场、交错、重播和 Reduced Motion。
4. 建立第一批语义区块：Hero、ProductShowcase、FeatureGrid、Story、CTA。
5. 迁移智能工厂机械运动，形成 Three 机械 Adapter 和工业样板。
6. 接入 GLTF AnimationMixer、相机和特效 Adapter。
7. 增加 `create:site`、主题变体、素材清单、截图回归和性能门禁。

## 验收门禁

- 页面与业务模块不直接导入 `gsap` 或 `framer-motion`。
- 动画代码不查询 DOM 类名、ID 或改写 `innerHTML`。
- 业务代码不出现裸写时长、缓动、运动距离和延迟。
- Adapter 通过依赖注入替换，Fake Adapter 可以驱动核心测试。
- 播放、暂停、跳转、重播、取消和 StrictMode 清理行为一致。
- Reduced Motion、移动端降级和低性能设备策略由 Runtime 统一处理。
- Three.js 每帧更新不通过 React `setState` 驱动。
- 同一 DOM 或 Three 属性只有一个运动 owner。

## 当前切片

已完成：

- Motion Token、Timing Preset、Reduced Motion 和视口触发。
- 可注入 UI Motion Runtime 与 GSAP Adapter。
- Fintech 页面从 Framer Motion 迁移到 Motion Plan。
- `Hero`、`ProductShowcase`、`FeatureGrid`、`Story`、`CTA` 五个语义区块。
- Product Launch 页面 Recipe 和 Studio 预览入口。
- 可独立接入的 Pointer Look 头部 / 眼睛鼠标追踪模块。

下一步：

- 为区块增加更多变体和共享元素转场。
- 增加 Deck / Auto 播放模式。
- 迁移机械运动、GLTF Clip、相机和 Galacean Effects Adapter。
- 增加 `create:site`、截图回归、移动端和性能门禁。

