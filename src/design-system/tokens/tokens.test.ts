import { describe, expect, it } from 'vitest'
import tokenSource from './tokens.json'
import { defaultTheme, themes } from '../generated/tokens'

function leafPaths(value: unknown, prefix = ''): string[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [prefix]
  return Object.entries(value).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('design tokens', () => {
  it('keeps every theme contract complete', () => {
    const themeNames = Object.keys(tokenSource.themes)
    const sourceThemes = tokenSource.themes as Record<string, unknown>
    const reference = leafPaths(sourceThemes[themeNames[0]]).sort()

    for (const themeName of themeNames) {
      expect(leafPaths(sourceThemes[themeName]).sort()).toEqual(reference)
    }
  })

  it('generates all runtime themes', () => {
    expect(Object.keys(themes).sort()).toEqual(Object.keys(tokenSource.themes).sort())
    expect(themes[defaultTheme]).toBeDefined()
  })

  it('exposes semantic color and motion tokens', () => {
    expect(themes['studio-dark'].color.text.primary).toBeTruthy()
    expect(themes['studio-dark'].color.border.accent).toBeTruthy()
    expect(themes['studio-dark'].motion['duration-fast']).toBe('150ms')
  })
})
