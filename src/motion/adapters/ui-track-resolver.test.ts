import { describe, expect, it } from 'vitest'
import { themes } from '@/design-system'
import { createUiMotionEnvironment } from '../tokens'
import { resolveUiTrack } from './ui-track-resolver'

describe('UI motion track resolver', () => {
  const environment = createUiMotionEnvironment(themes['studio-dark'], false)

  it('resolves semantic timing and distance tokens', () => {
    const track = resolveUiTrack(
      {
        target: 'hero',
        preset: 'fade-rise',
        timing: 'hero',
      },
      environment,
    )

    expect(track.duration).toBe(0.8)
    expect(track.ease).toBe('emphasized')
    expect(track.from.y).toBe(20)
    expect(track.to.y).toBe(0)
  })

  it('resolves named stagger and timeline position semantics', () => {
    const track = resolveUiTrack(
      {
        target: 'cards',
        preset: 'fade',
        timing: 'enter-fast',
        position: 'after',
        stagger: 'loose',
      },
      environment,
    )

    expect(track.position).toBe('after')
    expect(track.stagger).toBe(0.1)
  })
})

