import { useEffect, useRef, useState } from 'react'
import { useUiMotion } from '../runtime/MotionProvider'
import type { UiMotionBindings, UiMotionPlan } from './types'

export function useMotionOnVisible(
  plan: UiMotionPlan,
  bindings: UiMotionBindings,
  {
    enabled = true,
    rootMargin = '0px 0px -12% 0px',
    threshold = 0.12,
  }: {
    enabled?: boolean
    rootMargin?: string
    threshold?: number
  } = {},
) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const handleRef = useUiMotion(plan, bindings, {
    enabled,
    autoplay: false,
  })

  useEffect(() => {
    if (!enabled) {
      setVisible(false)
      return
    }

    const node = triggerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin, threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, rootMargin, threshold])

  useEffect(() => {
    if (!enabled || !visible) return
    handleRef.current?.play()
  }, [enabled, handleRef, visible])

  return triggerRef
}

