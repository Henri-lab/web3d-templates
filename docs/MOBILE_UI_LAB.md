# Mobile UI Lab

## 目标

Mobile UI Lab 用于研究和积累现代移动端页面：

- 高完成度布局。
- 设计 Token 和响应式规则。
- 进入、滚动、状态切换和微观反馈动效。
- Web、小程序、iOS、Android 的跨端实现策略。

它不是简单组件陈列页，而是把“视觉参考 → 可运行原型 → 技术适配方案 → 可复用素材”连成一条流程。

## 当前模板

| 模板 | 重点 |
| --- | --- |
| Editorial Commerce | 大字号编辑感、产品焦点、商业 CTA |
| Neo Finance | 数据卡片、图表动画、深色资产面板 |
| Editorial Feed | 杂志式排版、滚动节奏、内容层级 |
| Elastic Onboarding | 多步骤状态、弹性转场和进度反馈 |

代码位于 `src/mobile-ui/templates`，视觉规范入口是 `src/mobile-ui/data/layoutCatalog.ts` 和 `motionCatalog.ts`。

## 跨端策略

不存在一个“纯 React 项目一键生成所有平台”的通用方案。需要按交付目标选择：

| 目标 | 推荐路线 | 可复用内容 | 需要适配 |
| --- | --- | --- | --- |
| Web / H5 / PWA | React + Vite | 全部页面与动效 | 浏览器兼容、离线缓存 |
| 小程序 + H5 | Taro / uni-app | 业务模型、Token、布局思想、部分组件 | 原生组件、路由、支付、平台 API |
| iOS + Android | React Native / Expo | 数据层、设计系统、素材、流程 | 原生组件、手势与 Reanimated 动效 |
| WebView 容器 | Capacitor | 现有 React 页面 | 原生能力桥接与性能包体 |

当前 Lab 的组件层保持浏览器 React 可运行。若确定小程序或原生交付，再建立对应 adapter，不建议提前复制三套页面。

## 动效选型

- CSS/Framer Motion：页面布局、状态切换、微交互，优先使用。
- anime.js：时间线、SVG、数值和序列动画。
- Galacean Effects：设计师输出的 WebGL 粒子、图层和特效 JSON。
- React Native Reanimated：原生端手势和高帧率动画。

`@galacean/effects` 的 README 明确其 API 是加载动画资源并渲染，适合特效播放器；它不是通用页面动画框架。

## 素材来源

- [Galacean Effects](https://github.com/galacean/effects-runtime)
- [anime.js](https://animejs.com/)
- [Mobbin Apps](https://mobbin.com/discover/apps)
- [100 个设计参考网站](https://juejin.cn/post/7708343970518745107)

Mobbin 与外部截图只做调研记录，遵守账户许可，不把第三方界面截图当作本地可再分发素材。

## 采集规范

每个新页面先记录：

1. 目标用户和核心任务。
2. 信息层级和首屏动作。
3. 栅格、间距、字号和颜色 Token。
4. 动效触发、时长、缓动和降级。
5. 三个目标端的实现成本。
6. 可复用布局与不可复用的第三方视觉资产。
