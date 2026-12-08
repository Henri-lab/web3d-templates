import { describe, expect, it } from 'vitest'
import { createBuiltInSiteRegistry } from '../blocks'
import { productLaunchRecipe } from './productLaunch'

describe('product launch recipe', () => {
  it('resolves all semantic blocks from the built-in registry', () => {
    const page = createBuiltInSiteRegistry().resolvePage(productLaunchRecipe)

    expect(page.blocks.map((block) => block.kind)).toEqual([
      'hero',
      'product-showcase',
      'feature-grid',
      'story',
      'cta',
    ])
    expect(new Set(page.blocks.map((block) => block.id)).size).toBe(page.blocks.length)
    expect(page.blocks.every((block) => block.motionPackId)).toBe(true)
  })
})

