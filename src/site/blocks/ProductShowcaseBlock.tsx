import { useEffect, useMemo, useState } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useMotionOnVisible,
  type UiMotionBindings,
} from '@/motion'
import { useTheme } from '@/design-system'
import type { SiteBlockContent, SiteBlockRenderProps } from '../types'
import {
  LAUNCH_MOTION_TARGETS,
  productEntranceMotion,
} from '../motions/launchMotion'
import {
  PointerLookProductModel,
  type PointerLookModelConfig,
} from './PointerLookProductModel'

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductShowcaseBlockContent extends SiteBlockContent {
  index: string
  eyebrow: string
  title: string
  description: string
  specs: ProductSpec[]
  note: string
  pointerLook: PointerLookModelConfig
  showTrackingControl?: boolean
}

export function ProductShowcaseBlock({
  content,
  variant,
  motionEnabled,
}: SiteBlockRenderProps<ProductShowcaseBlockContent>) {
  const { tokens } = useTheme()
  const [pointerLookEnabled, setPointerLookEnabled] = useState(
    content.pointerLook.enabled,
  )
  const copy = useElementMotionTarget<HTMLDivElement>()
  const stage = useElementMotionTarget<HTMLDivElement>()
  const specs = useElementListMotionTarget<HTMLDivElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [LAUNCH_MOTION_TARGETS.productCopy]: copy.target,
      [LAUNCH_MOTION_TARGETS.productStage]: stage.target,
      [LAUNCH_MOTION_TARGETS.productSpecs]: specs.target,
    }),
    [copy.target, specs.target, stage.target],
  )
  const triggerRef = useMotionOnVisible(productEntranceMotion, bindings, {
    enabled: motionEnabled,
  })

  useEffect(() => {
    setPointerLookEnabled(content.pointerLook.enabled)
  }, [content.pointerLook.enabled])

  return (
    <div
      ref={triggerRef}
      className={`launch-product launch-product--${variant}`}
    >
      <div className="launch-product-stage-shell" ref={stage.ref}>
        <div className="launch-product-stage">
          <span className="launch-product-glow" />
          <span className="launch-product-stage-grid" />
          <PointerLookProductModel
            pointerLook={{
              ...content.pointerLook,
              enabled: pointerLookEnabled,
            }}
            colors={{
              accent: tokens.color.accent.default,
              accentSoft: tokens.color.accent.hover,
              surface: tokens.color.text.primary,
              dark: tokens.color.bg.app,
              light: tokens.color.text.primary,
            }}
          />
          <span className="launch-product-axis">X / 04</span>
          {content.showTrackingControl ? (
            <button
              type="button"
              className="launch-pointer-label"
              aria-pressed={pointerLookEnabled}
              onClick={() => setPointerLookEnabled((current) => !current)}
            >
              {pointerLookEnabled ? 'Tracking on' : 'Tracking off'}
            </button>
          ) : (
            <span className="launch-pointer-label">
              {pointerLookEnabled ? 'Head tracking' : 'Tracking off'}
            </span>
          )}
        </div>
      </div>

      <div ref={copy.ref} className="launch-product-copy">
        <div className="site-kicker">
          <span>{content.index}</span>
          <span>{content.eyebrow}</span>
        </div>
        <h2>{content.title}</h2>
        <p>{content.description}</p>

        <div className="launch-product-specs">
          {content.specs.map((spec, index) => (
            <div key={spec.label} ref={specs.bind(index)}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
        </div>

        <small>{content.note}</small>
      </div>
    </div>
  )
}

