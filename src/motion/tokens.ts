import type { ThemeTokens } from '@/design-system'

export type MotionDurationName = 'instant' | 'fast' | 'normal' | 'slow' | 'cinematic'
export type MotionEaseName = 'standard' | 'emphasized' | 'linear'
export type MotionDistanceName = 'sm' | 'md' | 'lg'
export type MotionStaggerName = 'tight' | 'base' | 'loose'

export type UiMotionTimingPreset =
  | 'enter-fast'
  | 'enter-primary'
  | 'enter-secondary'
  | 'exit-primary'
  | 'hero'

export interface UiMotionEnvironment {
  reducedMotion: boolean
  durations: Record<MotionDurationName, number>
  easings: Record<MotionEaseName, string>
  distances: Record<MotionDistanceName, number>
  staggers: Record<MotionStaggerName, number>
}

export const UI_MOTION_TIMINGS: Record<
  UiMotionTimingPreset,
  { duration: MotionDurationName; ease: MotionEaseName }
> = {
  'enter-fast': { duration: 'fast', ease: 'emphasized' },
  'enter-primary': { duration: 'slow', ease: 'emphasized' },
  'enter-secondary': { duration: 'normal', ease: 'emphasized' },
  'exit-primary': { duration: 'normal', ease: 'standard' },
  hero: { duration: 'cinematic', ease: 'emphasized' },
}

export function parseMotionTime(value: string): number {
  const normalized = value.trim()
  const match = normalized.match(/^(-?\d+(?:\.\d+)?)(ms|s)$/)
  if (!match) throw new Error(`Unsupported motion time token: ${value}`)
  const amount = Number(match[1])
  return match[2] === 'ms' ? amount / 1000 : amount
}

export function parseMotionDistance(value: string, rootFontSize = 16): number {
  const normalized = value.trim()
  const match = normalized.match(/^(-?\d+(?:\.\d+)?)(px|rem)$/)
  if (!match) throw new Error(`Unsupported motion distance token: ${value}`)
  const amount = Number(match[1])
  return match[2] === 'rem' ? amount * rootFontSize : amount
}

export function createUiMotionEnvironment(
  themeTokens: ThemeTokens,
  reducedMotion: boolean,
): UiMotionEnvironment {
  const motion = themeTokens.motion

  return {
    reducedMotion,
    durations: {
      instant: parseMotionTime(motion['duration-instant']),
      fast: parseMotionTime(motion['duration-fast']),
      normal: parseMotionTime(motion['duration-normal']),
      slow: parseMotionTime(motion['duration-slow']),
      cinematic: parseMotionTime(motion['duration-cinematic']),
    },
    easings: {
      standard: motion['ease-standard'],
      emphasized: motion['ease-emphasized'],
      linear: motion['ease-linear'],
    },
    distances: {
      sm: parseMotionDistance(motion['distance-sm']),
      md: parseMotionDistance(motion['distance-md']),
      lg: parseMotionDistance(motion['distance-lg']),
    },
    staggers: {
      tight: parseMotionTime(motion['stagger-tight']),
      base: parseMotionTime(motion['stagger-base']),
      loose: parseMotionTime(motion['stagger-loose']),
    },
  }
}

