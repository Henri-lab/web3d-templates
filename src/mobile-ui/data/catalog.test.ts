import { describe, expect, it } from 'vitest'
import { MOBILE_LAYOUTS } from './layoutCatalog'
import { MOTION_PATTERNS } from './motionCatalog'
import { PLATFORM_TARGETS, REFERENCE_LINKS } from './platformTargets'

describe('mobile UI material catalog', () => {
  it('registers runnable layouts with unique ids', () => {
    expect(MOBILE_LAYOUTS).toHaveLength(4)
    expect(new Set(MOBILE_LAYOUTS.map((layout) => layout.id)).size).toBe(
      MOBILE_LAYOUTS.length,
    )
    expect(MOBILE_LAYOUTS.every((layout) => layout.component)).toBe(true)
  })

  it('registers unique motion recipes', () => {
    expect(MOTION_PATTERNS.length).toBeGreaterThanOrEqual(6)
    expect(new Set(MOTION_PATTERNS.map((motion) => motion.id)).size).toBe(
      MOTION_PATTERNS.length,
    )
  })

  it('keeps platform and reference links explicit', () => {
    expect(PLATFORM_TARGETS.map((target) => target.id)).toEqual([
      'web',
      'miniapp',
      'native',
    ])
    expect(REFERENCE_LINKS.every((link) => link.url.startsWith('https://'))).toBe(
      true,
    )
  })
})
