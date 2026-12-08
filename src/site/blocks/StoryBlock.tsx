import { useMemo } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useMotionOnVisible,
  type UiMotionBindings,
} from '@/motion'
import type { SiteBlockContent, SiteBlockRenderProps } from '../types'
import {
  LAUNCH_MOTION_TARGETS,
  storyEntranceMotion,
} from '../motions/launchMotion'

export interface StoryMetric {
  value: string
  label: string
}

export interface StoryBlockContent extends SiteBlockContent {
  eyebrow: string
  statement: string
  body: string
  signature: string
  metrics: StoryMetric[]
}

export function StoryBlock({
  content,
  variant,
  motionEnabled,
}: SiteBlockRenderProps<StoryBlockContent>) {
  const statement = useElementMotionTarget<HTMLDivElement>()
  const metrics = useElementListMotionTarget<HTMLDivElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [LAUNCH_MOTION_TARGETS.storyStatement]: statement.target,
      [LAUNCH_MOTION_TARGETS.storyMetrics]: metrics.target,
    }),
    [metrics.target, statement.target],
  )
  const triggerRef = useMotionOnVisible(storyEntranceMotion, bindings, {
    enabled: motionEnabled,
  })

  return (
    <div
      ref={triggerRef}
      className={`launch-story launch-story--${variant}`}
    >
      <div ref={statement.ref} className="launch-story-statement">
        <div className="site-kicker">
          <span>04</span>
          <span>{content.eyebrow}</span>
        </div>
        <h2>{content.statement}</h2>
        <p>{content.body}</p>
        <small>{content.signature}</small>
      </div>

      <div className="launch-story-metrics">
        {content.metrics.map((metric, index) => (
          <div key={metric.label} ref={metrics.bind(index)}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

