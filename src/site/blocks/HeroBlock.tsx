import { useMemo } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useMotionOnVisible,
  type UiMotionBindings,
} from '@/motion'
import type { SiteBlockContent, SiteBlockRenderProps } from '../types'
import {
  heroEntranceMotion,
  LAUNCH_MOTION_TARGETS,
} from '../motions/launchMotion'

export interface HeroBlockContent extends SiteBlockContent {
  index: string
  eyebrow: string
  titleLead: string
  titleAccent: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  productCode: string
  edition: string
}

export function HeroBlock({
  content,
  variant,
  motionEnabled,
}: SiteBlockRenderProps<HeroBlockContent>) {
  const eyebrow = useElementMotionTarget<HTMLDivElement>()
  const title = useElementMotionTarget<HTMLHeadingElement>()
  const visual = useElementMotionTarget<HTMLDivElement>()
  const actions = useElementListMotionTarget<HTMLAnchorElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [LAUNCH_MOTION_TARGETS.heroEyebrow]: eyebrow.target,
      [LAUNCH_MOTION_TARGETS.heroTitle]: title.target,
      [LAUNCH_MOTION_TARGETS.heroVisual]: visual.target,
      [LAUNCH_MOTION_TARGETS.heroActions]: actions.target,
    }),
    [actions.target, eyebrow.target, title.target, visual.target],
  )
  const triggerRef = useMotionOnVisible(heroEntranceMotion, bindings, {
    enabled: motionEnabled,
  })

  return (
    <div
      ref={triggerRef}
      className={`launch-hero launch-hero--${variant}`}
    >
      <div className="launch-hero-copy">
        <div ref={eyebrow.ref} className="site-kicker">
          <span>{content.index}</span>
          <span>{content.eyebrow}</span>
        </div>
        <h1 ref={title.ref} className="launch-hero-title">
          <span>{content.titleLead}</span>
          <em>{content.titleAccent}</em>
        </h1>
        <p className="launch-hero-description">{content.description}</p>
        <div className="launch-hero-actions">
          <a ref={actions.bind(0)} href={content.primaryHref}>
            {content.primaryLabel}
            <span aria-hidden="true">↗</span>
          </a>
          <a ref={actions.bind(1)} href={content.secondaryHref}>
            {content.secondaryLabel}
          </a>
        </div>
      </div>

      <div ref={visual.ref} className="launch-hero-visual" aria-hidden="true">
        <div className="launch-hero-grid" />
        <div className="launch-orb">
          <span className="launch-orb-light" />
          <span className="launch-orb-band" />
          <span className="launch-orb-core" />
        </div>
        <div className="launch-orbit launch-orbit--outer" />
        <div className="launch-orbit launch-orbit--inner" />
        <div className="launch-hero-product-code">{content.productCode}</div>
        <div className="launch-hero-edition">{content.edition}</div>
      </div>
    </div>
  )
}

