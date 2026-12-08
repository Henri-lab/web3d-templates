import type { MotionPort } from '../contracts'
import type {
  MotionStaggerName,
  UiMotionEnvironment,
  UiMotionTimingPreset,
} from '../tokens'

export type UiMotionPreset = 'fade' | 'fade-rise' | 'scale-soft' | 'bars-grow'
export type UiMotionPosition = 'start' | 'with' | 'after'

export interface UiMotionTrack {
  target: string
  preset: UiMotionPreset
  timing: UiMotionTimingPreset
  position?: UiMotionPosition
  stagger?: MotionStaggerName
}

export interface UiMotionPlan {
  version: 1
  tracks: readonly UiMotionTrack[]
}

export interface ElementMotionTarget<TElement extends HTMLElement = HTMLElement> {
  getElements: () => readonly TElement[]
}

export type UiMotionBindings = Readonly<
  Record<string, ElementMotionTarget<HTMLElement>>
>

export type UiMotionPort = MotionPort<
  UiMotionPlan,
  UiMotionBindings,
  UiMotionEnvironment
>

