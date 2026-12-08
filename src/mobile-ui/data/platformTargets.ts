import type { PlatformTarget, ReferenceLink } from '../types'

export const PLATFORM_TARGETS: PlatformTarget[] = [
  {
    id: 'web',
    label: 'Web / PWA',
    stack: 'React + Vite',
    note: '当前 Mobile UI Lab 可直接运行。适合官网、H5、营销页、预约和内容型产品。',
  },
  {
    id: 'miniapp',
    label: '小程序 + H5',
    stack: 'Taro / uni-app',
    note: '页面结构和设计 Token 可复用；原生组件、路由、支付和平台 API 需要适配层。',
  },
  {
    id: 'native',
    label: 'iOS + Android',
    stack: 'Expo / React Native',
    note: '优先共享状态、数据、素材和设计系统；复杂动效需用 Reanimated 等原生动画方案重写。',
  },
]

export const REFERENCE_LINKS: ReferenceLink[] = [
  {
    title: 'Galacean Effects',
    url: 'https://github.com/galacean/effects-runtime',
    note: 'WebGL 动画播放器，适合粒子、图层和特效 JSON；不是页面布局框架。',
  },
  {
    title: 'anime.js',
    url: 'https://animejs.com/',
    note: '轻量时间线动画引擎，适合数值、SVG 和序列动画适配。',
  },
  {
    title: 'Mobbin Apps',
    url: 'https://mobbin.com/discover/apps',
    note: '真实产品流程和移动端界面参考，使用前确认账户和许可范围。',
  },
  {
    title: '100 个设计参考网站',
    url: 'https://juejin.cn/post/7708343970518745107',
    note: '按真实产品流程、动效、字体和配色等九类组织参考来源。',
  },
]
