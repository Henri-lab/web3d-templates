import type { UiMotionPlan } from '@/motion'

export const LAUNCH_MOTION_TARGETS = {
  heroEyebrow: 'hero.eyebrow',
  heroTitle: 'hero.title',
  heroVisual: 'hero.visual',
  heroActions: 'hero.actions',
  productCopy: 'product.copy',
  productStage: 'product.stage',
  productSpecs: 'product.specs',
  featureHeading: 'features.heading',
  featureCards: 'features.cards',
  storyStatement: 'story.statement',
  storyMetrics: 'story.metrics',
  ctaCopy: 'cta.copy',
  ctaActions: 'cta.actions',
} as const

export const heroEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: LAUNCH_MOTION_TARGETS.heroEyebrow,
      preset: 'fade',
      timing: 'enter-fast',
    },
    {
      target: LAUNCH_MOTION_TARGETS.heroTitle,
      preset: 'fade-rise',
      timing: 'hero',
      position: 'with',
    },
    {
      target: LAUNCH_MOTION_TARGETS.heroVisual,
      preset: 'scale-soft',
      timing: 'hero',
      position: 'with',
    },
    {
      target: LAUNCH_MOTION_TARGETS.heroActions,
      preset: 'fade-rise',
      timing: 'enter-secondary',
      position: 'after',
      stagger: 'base',
    },
  ],
}

export const productEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: LAUNCH_MOTION_TARGETS.productCopy,
      preset: 'fade-rise',
      timing: 'hero',
    },
    {
      target: LAUNCH_MOTION_TARGETS.productStage,
      preset: 'scale-soft',
      timing: 'hero',
      position: 'with',
    },
    {
      target: LAUNCH_MOTION_TARGETS.productSpecs,
      preset: 'fade-rise',
      timing: 'enter-secondary',
      position: 'after',
      stagger: 'tight',
    },
  ],
}

export const featuresEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: LAUNCH_MOTION_TARGETS.featureHeading,
      preset: 'fade-rise',
      timing: 'enter-primary',
    },
    {
      target: LAUNCH_MOTION_TARGETS.featureCards,
      preset: 'fade-rise',
      timing: 'enter-fast',
      position: 'after',
      stagger: 'loose',
    },
  ],
}

export const storyEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: LAUNCH_MOTION_TARGETS.storyStatement,
      preset: 'fade-rise',
      timing: 'hero',
    },
    {
      target: LAUNCH_MOTION_TARGETS.storyMetrics,
      preset: 'fade-rise',
      timing: 'enter-fast',
      position: 'after',
      stagger: 'base',
    },
  ],
}

export const ctaEntranceMotion: UiMotionPlan = {
  version: 1,
  tracks: [
    {
      target: LAUNCH_MOTION_TARGETS.ctaCopy,
      preset: 'fade-rise',
      timing: 'enter-primary',
    },
    {
      target: LAUNCH_MOTION_TARGETS.ctaActions,
      preset: 'scale-soft',
      timing: 'enter-fast',
      position: 'after',
    },
  ],
}

