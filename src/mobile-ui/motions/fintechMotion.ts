import type { UiMotionPlan } from '@/motion'

export const FINTECH_MOTION_TARGETS = {
  balance: 'balance',
  chartBars: 'chart-bars',
  actions: 'actions',
} as const

export const fintechEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: FINTECH_MOTION_TARGETS.balance,
      preset: 'fade-rise',
      timing: 'hero',
    },
    {
      target: FINTECH_MOTION_TARGETS.chartBars,
      preset: 'bars-grow',
      timing: 'enter-secondary',
      position: 'with',
      stagger: 'tight',
    },
    {
      target: FINTECH_MOTION_TARGETS.actions,
      preset: 'fade-rise',
      timing: 'enter-fast',
      position: 'after',
      stagger: 'base',
    },
  ],
}

