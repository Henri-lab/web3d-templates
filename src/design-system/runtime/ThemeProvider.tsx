import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  defaultTheme,
  themes,
  type ThemeName,
  type ThemeTokens,
} from '../generated/tokens'

const THEME_STORAGE_KEY = 'web-lab-theme'
const themeNames = Object.keys(themes) as ThemeName[]

interface ThemeContextValue {
  theme: ThemeName
  tokens: ThemeTokens
  themes: readonly ThemeName[]
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readInitialTheme(): ThemeName {
  const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName | null
  if (stored && stored in themes) return stored
  return defaultTheme
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      tokens: themes[theme],
      themes: themeNames,
      setTheme: setThemeState,
      toggleTheme: () =>
        setThemeState((current) =>
          current === 'studio-dark' ? 'studio-light' : 'studio-dark',
        ),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
