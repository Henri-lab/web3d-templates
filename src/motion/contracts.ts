export type MotionPlaybackStatus =
  | 'ready'
  | 'playing'
  | 'paused'
  | 'completed'
  | 'cancelled'

export type MotionCompletion = 'completed' | 'cancelled'

export interface MotionHandle {
  readonly status: MotionPlaybackStatus
  readonly finished: Promise<MotionCompletion>
  play: () => void
  pause: () => void
  seek: (timeSeconds: number) => void
  cancel: () => void
}

export interface MotionPort<TSpec, TBindings, TEnvironment> {
  compile: (
    spec: TSpec,
    bindings: TBindings,
    environment: TEnvironment,
  ) => MotionHandle
}

