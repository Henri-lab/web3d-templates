import { useCallback, useMemo, useRef, type RefObject } from 'react'
import type { ElementMotionTarget } from './types'

export interface ElementMotionRef<TElement extends HTMLElement> {
  ref: RefObject<TElement>
  target: ElementMotionTarget<TElement>
}

export interface ElementListMotionRef<TElement extends HTMLElement> {
  bind: (index: number) => (node: TElement | null) => void
  target: ElementMotionTarget<TElement>
}

export function useElementMotionTarget<TElement extends HTMLElement>(): ElementMotionRef<TElement> {
  const ref = useRef<TElement>(null)
  const target = useMemo<ElementMotionTarget<TElement>>(
    () => ({
      getElements: () => (ref.current ? [ref.current] : []),
    }),
    [],
  )

  return useMemo(() => ({ ref, target }), [target])
}

export function useElementListMotionTarget<TElement extends HTMLElement>(): ElementListMotionRef<TElement> {
  const nodes = useRef(new Map<number, TElement>())
  const callbacks = useRef(new Map<number, (node: TElement | null) => void>())
  const target = useMemo<ElementMotionTarget<TElement>>(
    () => ({
      getElements: () =>
        [...nodes.current.entries()]
          .sort(([left], [right]) => left - right)
          .map(([, node]) => node),
    }),
    [],
  )
  const bind = useCallback((index: number) => {
    const existing = callbacks.current.get(index)
    if (existing) return existing

    const callback = (node: TElement | null) => {
      if (node) nodes.current.set(index, node)
      else nodes.current.delete(index)
    }
    callbacks.current.set(index, callback)
    return callback
  }, [])

  return { bind, target }
}

