import { useMemo } from 'react'
import {
  useElementListMotionTarget,
  useElementMotionTarget,
  useUiMotion,
  type UiMotionBindings,
} from '@/motion'
import type { MobileTemplateProps } from '../types'
import {
  FINTECH_MOTION_TARGETS,
  fintechEntranceMotion,
} from '../motions/fintechMotion'

const bars = [38, 54, 46, 72, 62, 88, 76, 92, 68, 82, 58, 74]

export function FintechDemo({ motionEnabled }: MobileTemplateProps) {
  const balance = useElementMotionTarget<HTMLElement>()
  const chartBars = useElementListMotionTarget<HTMLSpanElement>()
  const actions = useElementListMotionTarget<HTMLButtonElement>()
  const bindings = useMemo<UiMotionBindings>(
    () => ({
      [FINTECH_MOTION_TARGETS.balance]: balance.target,
      [FINTECH_MOTION_TARGETS.chartBars]: chartBars.target,
      [FINTECH_MOTION_TARGETS.actions]: actions.target,
    }),
    [actions.target, balance.target, chartBars.target],
  )

  useUiMotion(fintechEntranceMotion, bindings, { enabled: motionEnabled })

  return (
    <div className="mobile-page fintech-page">
      <header className="mobile-topbar fintech-topbar">
        <div>
          <span className="fintech-mark">NØVA</span>
          <small>Good evening, Lin</small>
        </div>
        <button type="button" className="fintech-avatar">
          L
        </button>
      </header>

      <section ref={balance.ref} className="balance-card">
        <div className="balance-card-head">
          <span>Total balance</span>
          <span className="balance-live">LIVE</span>
        </div>
        <strong>$48,290.40</strong>
        <p>
          <span>+12.8%</span> this month
        </p>
        <div className="balance-glow" />
      </section>

      <section className="chart-card">
        <div className="mobile-section-head">
          <div>
            <small>Activity</small>
            <strong>Weekly flow</strong>
          </div>
          <button type="button">7D⌄</button>
        </div>
        <div className="fintech-chart">
          {bars.map((height, index) => (
            <span
              key={index}
              ref={chartBars.bind(index)}
              style={{ height: `${height}%` }}
              className={index === 7 ? 'chart-bar-active' : ''}
            />
          ))}
        </div>
      </section>

      <div className="fintech-actions">
        {[
          ['↑', 'Send'],
          ['↓', 'Request'],
          ['＋', 'Add'],
        ].map(([icon, label], index) => (
          <button
            type="button"
            key={label}
            ref={actions.bind(index)}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      <section className="transactions">
        <div className="mobile-section-head">
          <strong>Recent</strong>
          <small>View all</small>
        </div>
        <div className="transaction-row">
          <span className="transaction-icon">◎</span>
          <div>
            <strong>Design systems</strong>
            <small>Subscription · Today</small>
          </div>
          <b>−$26.00</b>
        </div>
        <div className="transaction-row">
          <span className="transaction-icon transaction-icon-green">↙</span>
          <div>
            <strong>Studio transfer</strong>
            <small>Income · Yesterday</small>
          </div>
          <b className="transaction-income">+$2,400</b>
        </div>
      </section>
    </div>
  )
}
