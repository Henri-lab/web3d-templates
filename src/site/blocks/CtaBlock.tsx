import { useMemo } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useMotionOnVisible,
  type UiMotionBindings,
} from '@/motion'
import type { SiteBlockContent, SiteBlockRenderProps } from '../types'
import {
  ctaEntranceMotion,
  LAUNCH_MOTION_TARGETS,
} from '../motions/launchMotion'

export interface CtaBlockContent extends SiteBlockContent {
  eyebrow: string
  title: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  footerNote: string
}

export function CtaBlock({
  content,
  variant,
  motionEnabled,
}: SiteBlockRenderProps<CtaBlockContent>) {
  const copy = useElementMotionTarget<HTMLDivElement>()
  const actions = useElementListMotionTarget<HTMLAnchorElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [LAUNCH_MOTION_TARGETS.ctaCopy]: copy.target,
      [LAUNCH_MOTION_TARGETS.ctaActions]: actions.target,
    }),
    [actions.target, copy.target],
  )
  const triggerRef = useMotionOnVisible(ctaEntranceMotion, bindings, {
    enabled: motionEnabled,
  })

  return (
    <div ref={triggerRef} className={`launch-cta launch-cta--${variant}`}>
      <div ref={copy.ref} className="launch-cta-copy">
        <div className="site-kicker">
          <span>05</span>
          <span>{content.eyebrow}</span>
        </div>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
      </div>

      <div className="launch-cta-actions">
        <a ref={actions.bind(0)} href={content.primaryHref}>
          {content.primaryLabel}
          <span aria-hidden="true">↗</span>
        </a>
        <a ref={actions.bind(1)} href={content.secondaryHref}>
          {content.secondaryLabel}
        </a>
      </div>

      <small className="launch-cta-footer">{content.footerNote}</small>
    </div>
  )
}

