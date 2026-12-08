import { useMemo, useState } from 'react'
import { DeviceFrame } from './components/DeviceFrame'
import { MOBILE_LAYOUTS } from './data/layoutCatalog'
import { MOTION_PATTERNS } from './data/motionCatalog'
import {
  PLATFORM_TARGETS,
  REFERENCE_LINKS,
} from './data/platformTargets'
import type { MobileWorkspaceTarget } from './types'
import './styles/mobile-ui.scss'

export function MobileUILab() {
  const [activeLayoutId, setActiveLayoutId] = useState(MOBILE_LAYOUTS[0].id)
  const [activeMotionId, setActiveMotionId] = useState(MOTION_PATTERNS[0].id)
  const [target, setTarget] = useState<MobileWorkspaceTarget>('web')
  const [motionEnabled, setMotionEnabled] = useState(true)
  const [replayKey, setReplayKey] = useState(0)
  const [query, setQuery] = useState('')

  const activeLayout =
    MOBILE_LAYOUTS.find((layout) => layout.id === activeLayoutId) ?? MOBILE_LAYOUTS[0]
  const activeMotion =
    MOTION_PATTERNS.find((motion) => motion.id === activeMotionId) ?? MOTION_PATTERNS[0]
  const activeTarget = PLATFORM_TARGETS.find((item) => item.id === target) ?? PLATFORM_TARGETS[0]
  const Template = activeLayout.component

  const filteredLayouts = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return MOBILE_LAYOUTS
    return MOBILE_LAYOUTS.filter((layout) =>
      [layout.title, layout.subtitle, layout.category, ...layout.tags]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    )
  }, [query])

  return (
    <main className="mobile-lab">
      <header className="mobile-lab-header">
        <div>
          <div className="mobile-lab-eyebrow">MOBILE / UI RESEARCH</div>
          <h1>现代移动端页面素材实验室</h1>
        </div>
        <div className="platform-switch" aria-label="跨端目标">
          {PLATFORM_TARGETS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={item.id === target ? 'platform-switch-active' : ''}
              onClick={() => setTarget(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mobile-lab-actions">
          <button
            type="button"
            className={motionEnabled ? 'is-active' : ''}
            onClick={() => setMotionEnabled((value) => !value)}
          >
            {motionEnabled ? '动效开启' : '动效关闭'}
          </button>
          <button type="button" onClick={() => setReplayKey((value) => value + 1)}>
            ↻ 重播
          </button>
        </div>
      </header>

      <div className="mobile-lab-body">
        <aside className="mobile-lab-panel layout-panel">
          <div className="mobile-panel-heading">
            <span>布局素材</span>
            <span>{filteredLayouts.length}</span>
          </div>
          <input
            className="mobile-lab-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索电商、金融、排版…"
            aria-label="搜索布局素材"
          />
          <div className="layout-list">
            {filteredLayouts.map((layout) => (
              <button
                type="button"
                key={layout.id}
                className={`layout-card ${layout.id === activeLayoutId ? 'layout-card-active' : ''}`}
                onClick={() => setActiveLayoutId(layout.id)}
              >
                <span
                  className="layout-accent"
                  style={{ backgroundColor: layout.accent }}
                />
                <span className="layout-card-copy">
                  <small>{layout.category}</small>
                  <strong>{layout.title}</strong>
                  <span>{layout.subtitle}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="mobile-lab-section">
            <div className="mobile-panel-heading">
              <span>目标端</span>
              <span>策略</span>
            </div>
            <div className="platform-note">
              <strong>{activeTarget.stack}</strong>
              <p>{activeTarget.note}</p>
            </div>
          </div>
        </aside>

        <section className="mobile-preview-stage">
          <div className="mobile-preview-glow" />
          <DeviceFrame key={`${activeLayout.id}-${replayKey}`} label={activeLayout.title}>
            <Template motionEnabled={motionEnabled} />
          </DeviceFrame>
          <div className="mobile-preview-tags">
            {activeLayout.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        </section>

        <aside className="mobile-lab-panel motion-panel">
          <div className="mobile-panel-heading">
            <span>动效素材</span>
            <span>{MOTION_PATTERNS.length}</span>
          </div>
          <div className="motion-list">
            {MOTION_PATTERNS.map((motion) => (
              <button
                type="button"
                key={motion.id}
                className={`motion-card ${motion.id === activeMotionId ? 'motion-card-active' : ''}`}
                onClick={() => {
                  setActiveMotionId(motion.id)
                  setReplayKey((value) => value + 1)
                }}
              >
                <span className="motion-index">
                  {String(MOTION_PATTERNS.indexOf(motion) + 1).padStart(2, '0')}
                </span>
                <span>
                  <strong>{motion.title}</strong>
                  <small>{motion.duration}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="motion-detail">
            <small>当前动效参考</small>
            <h2>{activeMotion.title}</h2>
            <p>{activeMotion.description}</p>
            <dl>
              <div>
                <dt>Duration</dt>
                <dd>{activeMotion.duration}</dd>
              </div>
              <div>
                <dt>Easing</dt>
                <dd>{activeMotion.easing}</dd>
              </div>
            </dl>
          </div>

          <div className="mobile-lab-section">
            <div className="mobile-panel-heading">
              <span>资料来源</span>
              <span>外部</span>
            </div>
            <div className="reference-list">
              {REFERENCE_LINKS.map((reference) => (
                <a
                  key={reference.url}
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{reference.title} ↗</strong>
                  <span>{reference.note}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
