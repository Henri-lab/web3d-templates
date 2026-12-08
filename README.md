# Web Lab Studio

面向 Three.js 场景和现代移动端页面的研发工作台。目标是在接到“智能工厂、机械展示、数字孪生、移动端产品、互动营销”等需求时，快速组合已有系统、素材和动效，而不是每次从空白项目搭建。

## 工作区

- **Web3D Workbench**：解耦的 Three.js 场景、对象、材质、灯光、相机、动作、碰撞和测量系统。
- **Mobile UI Lab**：移动端布局、动效、设计 Token、跨端策略和外部设计参考库。
- **Product Launch**：由 Hero、产品展示、特性、故事和 CTA 区块组合的商业站点配方。

## 当前能力

- 智能工厂示例场景，内置可动画的桥式起重机、输送带、加工设备和托盘。
- 可插拔场景模块：智能工厂和产品展示模块通过同一协议切换。
- 场景对象库：起重机、输送带、设备、托盘和基础几何体。
- 选择、移动、旋转、缩放与网格吸附。
- PBR 材质预设、颜色、金属度、粗糙度和透明度编辑。
- 厂房、棚拍、黄昏和中性灯光预设。
- 等轴、正面、俯视和近景相机预设。
- 基于旋转 AABB 的对象碰撞诊断和视口冲突标记。
- 地面双点测距，显示实时距离标签并记录测量历史。
- 播放/暂停机械动画，支持对象速度与全局速度。
- 场景 JSON 导入/导出，并自动保存到浏览器本地。
- 视角控制、坐标轴 Gizmo、网格与渲染质量切换。
- Mobile UI Lab 内置编辑感电商、金融仪表盘、杂志内容流和弹性引导四个高完成度页面。
- 移动端动效素材库包含 Fade Rise、Stagger Grid、Shared Axis、Spring Sheet、Number Roll 和 Soft Parallax。
- 提供 Web/PWA、小程序和 React Native 三条跨端路线评估。
- 设计 Token 单一源自动生成 CSS Variables、SCSS 桥接变量和 TypeScript Theme Tokens。
- 支持 `studio-dark` / `studio-light` 运行时主题切换，并持久化用户选择。
- 声明式 Motion Plan、可注入 GSAP Adapter 和进入视口播放协议。
- 可复用 SiteBlockRegistry、页面 Recipe 和首个产品发布行业样板。

![Product Launch 页面预览](docs/previews/product-launch.png)

## 启动

```bash
npm install
npm run dev
```

打开 `http://localhost:5173`。

## 线上地址

`https://realonly.fun/lab/`

更新生产环境：

```bash
npm run deploy:server
```

部署说明见 [deploy/README.md](deploy/README.md)。

## 架构

```text
modules/       行业模块：智能工厂、产品展示、未来客户场景
    ↓
systems/       公共能力：灯光、材质、相机、动作、碰撞、测量
    ↓
core/          对象协议、模块协议、注册中心、场景生命周期
```

智能工厂不是公共系统的一部分，只是 `src/modules/smart-factory` 下的一个可拔插模块。工作台只认识 `SceneModuleDefinition` 和 `ObjectDefinition` 协议。

完整约束见 [Web3D 架构](docs/WEB3D_ARCHITECTURE.md)。

## 快捷键

| 按键 | 功能 |
| --- | --- |
| `Q` | 选择 |
| `W` | 移动 |
| `E` | 旋转 |
| `R` | 缩放 |
| `M` | 测距 |
| `Space` | 播放/暂停 |
| `Cmd/Ctrl + D` | 复制选中对象 |
| `Delete` | 删除选中对象 |
| `Esc` | 取消选择 |

## 目录

```text
src/
├── design-system/          # Token 源、生成物、ThemeProvider
├── motion/                 # 声明式运动协议、Runtime 和 Adapter
├── site/                   # 页面区块、PageRecipe 和组合协议
├── studio/                 # 两个一级工作区切换
├── mobile-ui/              # 移动端布局、动效和跨端研究
├── web3d/
│   ├── core/               # 对象/模块协议与注册中心
│   ├── systems/            # 灯光、材质、相机、动作、碰撞、测量
│   └── objects/            # 内置基础几何对象
├── modules/
│   ├── smart-factory/      # 智能工厂业务模块
│   └── product-showcase/   # 非工厂模块，验证可插拔性
├── components/workbench/   # 工作台 UI、视口与检查器
├── components/lab/         # 几何体、材质、Shader、模型实验
├── components/effects/     # 粒子和后处理
├── components/scene/       # 通用 Three.js 场景组件
├── components/ui/          # 通用 UI
├── stores/                 # 场景状态、测量、材质和动画
├── animations/             # GSAP 动画工具
├── types/                  # 场景对象和工作区类型
assets/                     # 可复用素材与授权清单
templates/                  # 场景构件索引
docs/                       # 客户项目工作流
scripts/                    # 客户项目脚手架
```

## 新增模块

新任务按以下流程接入：

1. 运行 `npm run create:module -- <module-name>`。
2. 用 `defineObject()` 注册行业对象及默认碰撞、材质、动作参数。
3. 用 `createScene()` 组合模块对象与内置公共对象。
4. 工作台通过约定自动发现模块，无需修改公共注册文件。
5. 自动获得模块入口、隔离对象库、灯光、相机、碰撞和测量能力。

详细示例见 [新增业务模块](docs/ADDING_A_MODULE.md) 和 [新增公共系统](docs/ADDING_A_SYSTEM.md)。

## 创建客户项目

```bash
npm run create:client -- smart-factory-demo
cd projects/smart-factory-demo
npm install
npm run dev
```

客户项目默认不进入素材库 Git 仓库。通用组件成熟后再回流到 `src/components/`，通用素材回流到 `assets/`。

## 素材与验收

- [素材库规范](assets/README.md)
- [Web3D 架构](docs/WEB3D_ARCHITECTURE.md)
- [Mobile UI Lab](docs/MOBILE_UI_LAB.md)
- [Design Token 系统](docs/DESIGN_TOKENS.md)
- [官网生产线架构](docs/SITE_PRODUCTION_ARCHITECTURE.md)
- [Pointer Look 模型追踪](docs/POINTER_LOOK.md)
- [新增业务模块](docs/ADDING_A_MODULE.md)
- [新增公共系统](docs/ADDING_A_SYSTEM.md)
- [素材授权规则](docs/ASSET_LICENSING.md)
- [客户项目工作流](docs/CLIENT_WORKFLOW.md)
- [场景构件说明](templates/README.md)

## 下一步扩展

- GLTF 模型拖拽导入和材质槽检查。
- 点到点、点到面和包围盒尺寸测量。
- 对象路径关键帧与起重机吊运任务编辑器。
- 对象组合、预制体和软链接实例。
- Web Workers / GLTF 压缩与资源体积审计。
- Playwright 场景截图回归和性能门禁。
