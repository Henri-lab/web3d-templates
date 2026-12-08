import { gsap } from 'gsap'
import type { MotionCompletion, MotionHandle, MotionPlaybackStatus } from '../contracts'
import type { MotionEaseName } from '../tokens'
import { resolveUiTrack } from './ui-track-resolver'
import type {
  UiMotionBindings,
  UiMotionPlan,
  UiMotionPort,
} from '../ui/types'

const EASE_MAP: Record<MotionEaseName, string> = {
  standard: 'power2.out',
  emphasized: 'power3.out',
  linear: 'none',
}

function resolveTrackElements(
  bindings: UiMotionBindings,
  target: string,
): readonly HTMLElement[] {
  const binding = bindings[target]
  if (!binding) {
    throw new Error(`Missing UI motion binding: ${target}`)
  }
  const elements = binding.getElements()
  if (elements.length === 0) {
    throw new Error(`UI motion target has no mounted element: ${target}`)
  }
  return elements
}

function createImmediateHandle(): MotionHandle {
  let status: MotionPlaybackStatus = 'completed'
  return {
    get status() {
      return status
    },
    finished: Promise.resolve<MotionCompletion>('completed'),
    play: () => undefined,
    pause: () => undefined,
    seek: () => undefined,
    cancel: () => {
      status = 'cancelled'
    },
  }
}

export function createGsapUiAdapter(): UiMotionPort {
  return {
    compile: (spec: UiMotionPlan, bindings: UiMotionBindings, environment) => {
      if (spec.version !== 1) {
        throw new Error(`Unsupported UI motion plan version: ${String(spec.version)}`)
      }

      const resolvedTracks = spec.tracks.map((trackItem) => {
        const resolved = resolveUiTrack(trackItem, environment)
        return {
          ...resolved,
          elements: resolveTrackElements(bindings, trackItem.target),
        }
      })

      if (environment.reducedMotion) {
        for (const trackItem of resolvedTracks) {
          gsap.set(trackItem.elements, trackItem.to)
        }
        return createImmediateHandle()
      }

      const timeline = gsap.timeline({ paused: true })
      let status: MotionPlaybackStatus = 'ready'
      let resolveFinished: (result: MotionCompletion) => void = () => undefined
      const finished = new Promise<MotionCompletion>((resolve) => {
        resolveFinished = resolve
      })

      for (const trackItem of resolvedTracks) {
        gsap.set(trackItem.elements, trackItem.from)
      }

      resolvedTracks.forEach((trackItem, index) => {
        const vars: gsap.TweenVars = {
          ...trackItem.to,
          duration: trackItem.duration,
          ease: EASE_MAP[trackItem.ease],
          ...(trackItem.stagger > 0 ? { stagger: trackItem.stagger } : {}),
        }
        const position =
          index === 0 || trackItem.position === 'start'
            ? undefined
            : trackItem.position === 'after'
              ? '>'
              : '<'

        if (position === undefined) timeline.to(trackItem.elements, vars)
        else timeline.to(trackItem.elements, vars, position)
      })

      timeline.eventCallback('onComplete', () => {
        status = 'completed'
        resolveFinished('completed')
      })

      return {
        get status() {
          return status
        },
        finished,
        play: () => {
          if (status === 'ready' || status === 'paused') {
            status = 'playing'
            timeline.play()
          }
        },
        pause: () => {
          if (status !== 'playing') return
          status = 'paused'
          timeline.pause()
        },
        seek: (timeSeconds) => {
          timeline.seek(timeSeconds)
        },
        cancel: () => {
          if (status === 'completed' || status === 'cancelled') return
          timeline.eventCallback('onComplete', null)
          timeline.progress(1)
          timeline.kill()
          status = 'cancelled'
          resolveFinished('cancelled')
        },
      }
    },
  }
}

