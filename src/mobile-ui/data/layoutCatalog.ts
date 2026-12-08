import type { MobileLayoutDefinition } from '../types'
import { CommerceDemo } from '../templates/CommerceDemo'
import { EditorialDemo } from '../templates/EditorialDemo'
import { FintechDemo } from '../templates/FintechDemo'
import { OnboardingDemo } from '../templates/OnboardingDemo'

export const MOBILE_LAYOUTS: MobileLayoutDefinition[] = [
  {
    id: 'editorial-commerce',
    title: 'Editorial Commerce',
    subtitle: '编辑感电商首屏、产品焦点和大字号价格层级。',
    category: '电商',
    tags: ['hero', 'product', 'editorial', 'commerce'],
    accent: '#d7ff65',
    component: CommerceDemo,
  },
  {
    id: 'neo-finance',
    title: 'Neo Finance',
    subtitle: '深色资产面板、动态图表和快捷操作。',
    category: '金融',
    tags: ['dashboard', 'chart', 'dark', 'fintech'],
    accent: '#7dd3fc',
    component: FintechDemo,
  },
  {
    id: 'editorial-feed',
    title: 'Editorial Feed',
    subtitle: '杂志式内容流、超大标题和滚动节奏。',
    category: '内容',
    tags: ['feed', 'magazine', 'typography', 'story'],
    accent: '#f97316',
    component: EditorialDemo,
  },
  {
    id: 'elastic-onboarding',
    title: 'Elastic Onboarding',
    subtitle: '多步骤引导、弹性切换和强视觉进度反馈。',
    category: '引导',
    tags: ['onboarding', 'stepper', 'gradient', 'interactive'],
    accent: '#818cf8',
    component: OnboardingDemo,
  },
]
