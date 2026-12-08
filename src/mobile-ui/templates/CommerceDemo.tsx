import { motion } from 'framer-motion'
import type { MobileTemplateProps } from '../types'

export function CommerceDemo({ motionEnabled }: MobileTemplateProps) {
  const duration = motionEnabled ? 0.7 : 0

  return (
    <div className="mobile-page commerce-page">
      <header className="mobile-topbar commerce-topbar">
        <span className="commerce-brand">CIRCA®</span>
        <button type="button" className="commerce-bag">
          Bag <span>02</span>
        </button>
      </header>

      <motion.section
        className="commerce-hero"
        initial={motionEnabled ? { opacity: 0, scale: 0.94, y: 24 } : false}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="commerce-index">OBJECT 01 / 04</span>
        <div className="commerce-orb">
          <div className="commerce-orb-inner" />
        </div>
        <div className="commerce-orbit commerce-orbit-a" />
        <div className="commerce-orbit commerce-orbit-b" />
        <span className="commerce-vertical-note">SOFT FORM / 2027</span>
      </motion.section>

      <motion.section
        className="commerce-copy"
        initial={motionEnabled ? { opacity: 0, y: 18 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: motionEnabled ? 0.12 : 0 }}
      >
        <p className="eyebrow">Limited objects for daily rituals</p>
        <h1>
          Quiet
          <br />
          luxury.
        </h1>
        <p className="commerce-description">
          A collection of tactile objects shaped by warm light, honest materials and
          deliberate absence.
        </p>
      </motion.section>

      <motion.div
        className="commerce-purchase"
        initial={motionEnabled ? { opacity: 0, y: 28 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: motionEnabled ? 0.22 : 0 }}
      >
        <div>
          <small>THE PULSE LAMP</small>
          <strong>$248</strong>
        </div>
        <button type="button">Add object ↗</button>
      </motion.div>
    </div>
  )
}
