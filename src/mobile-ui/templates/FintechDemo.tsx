import { motion } from 'framer-motion'
import type { MobileTemplateProps } from '../types'

const bars = [38, 54, 46, 72, 62, 88, 76, 92, 68, 82, 58, 74]

export function FintechDemo({ motionEnabled }: MobileTemplateProps) {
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

      <motion.section
        className="balance-card"
        initial={motionEnabled ? { opacity: 0, y: 20 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: motionEnabled ? 0.55 : 0, ease: 'easeOut' }}
      >
        <div className="balance-card-head">
          <span>Total balance</span>
          <span className="balance-live">LIVE</span>
        </div>
        <strong>$48,290.40</strong>
        <p>
          <span>+12.8%</span> this month
        </p>
        <div className="balance-glow" />
      </motion.section>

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
            <motion.span
              key={index}
              initial={motionEnabled ? { scaleY: 0 } : false}
              animate={{ scaleY: 1 }}
              transition={{
                duration: motionEnabled ? 0.45 : 0,
                delay: motionEnabled ? index * 0.035 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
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
          <motion.button
            type="button"
            key={label}
            initial={motionEnabled ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: motionEnabled ? 0.15 + index * 0.06 : 0 }}
          >
            <span>{icon}</span>
            {label}
          </motion.button>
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
