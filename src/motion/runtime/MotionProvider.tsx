import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useTheme } from '@/design-system'
import type { MotionHandle } from '../contracts'
import {
  createUiMotionEnvironment,
  type UiMotionEnvironment,
} from '../tokens'
import type {
  UiMotionBindings,
  UiMotionPlan,
  UiMotionPort,
} from '../ui/types'

export interface MotionRuntime {
  ui: UiMotionPort
}

interface MotionRuntimeContextValue {
  runtime: MotionRuntime
  uiEnvironment: UiMotionEnvironment
}

const MotionRuntimeContext = createContext<MotionRuntimeContextValue | null>(null)

function getReducedMotionPreference() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionPreference)

  useEffect(() => {
    if (!window.matchMedia) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return reducedMotion
}

export function MotionProvider({
  runtime,
  children,
}: {
  runtime: MotionRuntime
  children: ReactNode
}) {
  const { tokens } = useTheme()
  const reducedMotion = usePrefersReducedMotion()
  const value = useMemo<MotionRuntimeContextValue>(
    () => ({
      runtime,
      uiEnvironment: createUiMotionEnvironment(tokens, reducedMotion),
    }),
    [reducedMotion, runtime, tokens],
  )

  return (
    <MotionRuntimeContext.Provider value={value}>
      {children}
    </MotionRuntimeContext.Provider>
  )
}

function useMotionRuntime() {
  const value = useContext(MotionRuntimeContext)
  if (!value) throw new Error('Motion hooks must be used inside MotionProvider')
  return value
}

export function useUiMotion(
  plan: UiMotionPlan,
  bindings: UiMotionBindings,
  { enabled = true, autoplay = true }: { enabled?: boolean; autoplay?: boolean } = {},
) {
  const { runtime, uiEnvironment } = useMotionRuntime()
  const handleRef = useRef<MotionHandle | null>(null)

  useLayoutEffect(() => {
    if (!enabled) return

    try {
      const handle = runtime.ui.compile(plan, bindings, uiEnvironment)
      handleRef.current = handle
      if (autoplay) handle.play()

      return () => {
        if (handleRef.current === handle) handleRef.current = null
        handle.cancel()
      }
    } catch (error) {
      console.error('[motion] UI motion could not be compiled', error)
    }
  }, [bindings, enabled, plan, runtime.ui, uiEnvironment])

  return handleRef
}

