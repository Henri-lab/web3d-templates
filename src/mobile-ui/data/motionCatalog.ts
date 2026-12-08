import type { MotionPattern } from '../types'

export const MOTION_PATTERNS: MotionPattern[] = [
  {
    id: 'fade-rise',
    title: 'Fade Rise',
    description: '标题、正文和操作按钮按层级依次进入，适合首屏建立节奏。',
    duration: '480–720ms',
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    tags: ['entrance', 'hierarchy'],
  },
  {
    id: 'stagger-grid',
    title: 'Stagger Grid',
    description: '卡片按 40–70ms 间隔错峰出现，避免整屏同时运动。',
    duration: '60ms stagger',
    easing: 'spring(220, 28)',
    tags: ['list', 'cards'],
  },
  {
    id: 'shared-axis',
    title: 'Shared Axis',
    description: '页面或卡片沿同一方向滑动切换，保持空间连续性。',
    duration: '320–420ms',
    easing: 'ease-out',
    tags: ['navigation', 'transition'],
  },
  {
    id: 'spring-sheet',
    title: 'Spring Sheet',
    description: '底部操作层弹性进入，适合筛选、购买和二次确认。',
    duration: '420ms',
    easing: 'spring(260, 24)',
    tags: ['sheet', 'gesture'],
  },
  {
    id: 'number-roll',
    title: 'Number Roll',
    description: '金额和指标使用短距离位移与透明度变化，强化数据反馈。',
    duration: '520ms',
    easing: 'ease-out',
    tags: ['finance', 'data'],
  },
  {
    id: 'soft-parallax',
    title: 'Soft Parallax',
    description: '背景、主体、文字以不同速度移动，控制幅度避免眩晕。',
    duration: 'scroll-linked',
    easing: 'linear + damping',
    tags: ['scroll', 'editorial'],
  },
]
