import { describe, expect, it } from 'vitest'
import { SiteBlockRegistry, defineSiteBlock } from './registry'
import type { SitePageRecipe } from './types'

const hero = defineSiteBlock({
  kind: 'hero',
  label: 'Hero',
  category: 'hero',
  description: 'Primary page opener',
  variants: ['editorial', 'split'],
  defaultVariant: 'editorial',
  createDefaultContent: () => ({
    eyebrow: 'LAUNCH',
    title: 'Default title',
  }),
  component: () => null,
})

const recipe: SitePageRecipe = {
  id: 'launch-page',
  name: 'Launch',
  mode: 'scroll',
  themeId: 'studio-dark',
  runtimeProfileId: 'web-default',
  blocks: [
    {
      id: 'hero-01',
      kind: 'hero',
      variant: 'split',
      content: { title: 'A client title' },
      motionPackId: 'editorial-enter',
    },
  ],
}

describe('SiteBlockRegistry', () => {
  it('resolves a page recipe with defaults and overrides', () => {
    const registry = new SiteBlockRegistry([hero])
    const resolved = registry.resolvePage(recipe)

    expect(resolved.blocks[0]).toMatchObject({
      id: 'hero-01',
      kind: 'hero',
      variant: 'split',
      motionPackId: 'editorial-enter',
      content: {
        eyebrow: 'LAUNCH',
        title: 'A client title',
      },
    })
  })

  it('rejects unknown blocks, variants and duplicate instance ids', () => {
    const registry = new SiteBlockRegistry([hero])

    expect(() =>
      registry.resolvePage({
        ...recipe,
        blocks: [{ id: 'missing', kind: 'unknown' }],
      }),
    ).toThrow('Unknown site block kind')

    expect(() =>
      registry.resolvePage({
        ...recipe,
        blocks: [{ id: 'hero-01', kind: 'hero', variant: 'missing' }],
      }),
    ).toThrow('Unknown variant')

    expect(() =>
      registry.resolvePage({
        ...recipe,
        blocks: [
          { id: 'hero-01', kind: 'hero' },
          { id: 'hero-01', kind: 'hero' },
        ],
      }),
    ).toThrow('Duplicate site block instance id')
  })

  it('validates block definitions when they are registered', () => {
    expect(() =>
      defineSiteBlock({
        ...hero,
        kind: 'invalid-hero',
        defaultVariant: 'missing',
      }),
    ).toThrow('Default variant')
  })
})

