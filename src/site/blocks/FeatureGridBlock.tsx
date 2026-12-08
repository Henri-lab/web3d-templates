import { useMemo } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useMotionOnVisible,
  type UiMotionBindings,
} from '@/motion'
import type { SiteBlockContent, SiteBlockRenderProps } from '../types'
import {
  featuresEntranceMotion,
  LAUNCH_MOTION_TARGETS,
} from '../motions/launchMotion'

export interface FeatureItem {
  index: string
  title: string
  body: string
  meta: string
}

export interface FeatureGridBlockContent extends SiteBlockContent {
  eyebrow: string
  title: string
  description: string
  features: FeatureItem[]
}

export function FeatureGridBlock({
  content,
  variant,
  motionEnabled,
}: SiteBlockRenderProps<FeatureGridBlockContent>) {
  const heading = useElementMotionTarget<HTMLDivElement>()
  const cards = useElementListMotionTarget<HTMLElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [LAUNCH_MOTION_TARGETS.featureHeading]: heading.target,
      [LAUNCH_MOTION_TARGETS.featureCards]: cards.target,
    }),
    [cards.target, heading.target],
  )
  const triggerRef = useMotionOnVisible(featuresEntranceMotion, bindings, {
    enabled: motionEnabled,
  })

  return (
    <div
      ref={triggerRef}
      className={`launch-features launch-features--${variant}`}
    >
      <div ref={heading.ref} className="launch-features-heading">
        <div className="site-kicker">
          <span>03</span>
          <span>{content.eyebrow}</span>
        </div>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
      </div>

      <div className="launch-feature-grid">
        {content.features.map((feature, index) => (
          <article key={feature.index} ref={cards.bind(index)}>
            <span className="launch-feature-index">{feature.index}</span>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
            <small>{feature.meta}</small>
          </article>
        ))}
      </div>
    </div>
  )
}

