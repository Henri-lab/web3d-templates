import {
  UI_MOTION_TIMINGS,
  type MotionEaseName,
  type UiMotionEnvironment,
} from '../tokens'
import type { UiMotionPreset, UiMotionTrack } from '../ui/types'

export interface ResolvedUiTrack {
  from: Record<string, string | number | undefined>
  to: Record<string, string | number | undefined>
  duration: number
  ease: MotionEaseName
  stagger: number
  position: 'start' | 'with' | 'after'
}

function resolvePreset(
  preset: UiMotionPreset,
  environment: UiMotionEnvironment,
): Pick<ResolvedUiTrack, 'from' | 'to'> {
  switch (preset) {
    case 'fade':
      return {
        from: { opacity: 0 },
        to: { opacity: 1 },
      }
    case 'fade-rise':
      return {
        from: { opacity: 0, y: environment.distances.md },
        to: { opacity: 1, y: 0 },
      }
    case 'scale-soft':
      return {
        from: { opacity: 0, scale: 0.96 },
        to: { opacity: 1, scale: 1 },
      }
    case 'bars-grow':
      return {
        from: {
          opacity: 0.35,
          scaleY: 0,
          transformOrigin: 'center bottom',
        },
        to: { opacity: 1, scaleY: 1 },
      }
  }
}

export function resolveUiTrack(
  track: UiMotionTrack,
  environment: UiMotionEnvironment,
): ResolvedUiTrack {
  const timing = UI_MOTION_TIMINGS[track.timing]
  return {
    ...resolvePreset(track.preset, environment),
    duration: environment.durations[timing.duration],
    ease: timing.ease,
    stagger: track.stagger ? environment.staggers[track.stagger] : 0,
    position: track.position ?? 'start',
  }
}

