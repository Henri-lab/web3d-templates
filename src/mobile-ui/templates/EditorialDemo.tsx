import { motion } from 'framer-motion'
import type { MobileTemplateProps } from '../types'

export function EditorialDemo({ motionEnabled }: MobileTemplateProps) {
  return (
    <div className="mobile-page editorial-page">
      <header className="mobile-topbar editorial-topbar">
        <span>FIELD NOTES</span>
        <button type="button">MENU</button>
      </header>

      <div className="editorial-meta">
        <span>ISSUE 07</span>
        <span>SPRING / 2027</span>
      </div>

      <motion.h1
        initial={motionEnabled ? { opacity: 0, y: 35 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: motionEnabled ? 0.8 : 0, ease: [0.16, 1, 0.3, 1] }}
        className="editorial-title"
      >
        New forms
        <br />
        of <em>living.</em>
      </motion.h1>

      <motion.div
        className="editorial-collage"
        initial={motionEnabled ? { opacity: 0, scale: 1.04 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: motionEnabled ? 0.9 : 0, delay: motionEnabled ? 0.12 : 0 }}
      >
        <div className="editorial-shape editorial-shape-a" />
        <div className="editorial-shape editorial-shape-b" />
        <span>STUDY 14 — OBJECTS IN TRANSITION</span>
      </motion.div>

      <div className={motionEnabled ? 'editorial-marquee motion-enabled' : 'editorial-marquee'}>
        <span>MATERIALS · MOVEMENT · CULTURE · SPACE · MATERIALS · MOVEMENT · CULTURE</span>
      </div>

      <section className="editorial-story">
        <span>01</span>
        <div>
          <h2>Designing for a slower kind of attention</h2>
          <p>
            Interiors, objects and digital spaces that invite pause instead of demanding
            another tap.
          </p>
          <button type="button">Read the story ↗</button>
        </div>
      </section>
    </div>
  )
}
