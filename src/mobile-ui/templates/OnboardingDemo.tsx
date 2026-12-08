import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { MobileTemplateProps } from '../types'

const steps = [
  {
    kicker: 'A NEW RHYTHM',
    title: 'Make space for what matters.',
    body: 'A calm, expressive tool for planning the work and life you actually want.',
    glyph: '◒',
  },
  {
    kicker: 'STAY IN FLOW',
    title: 'Capture ideas before they disappear.',
    body: 'Fast entry, thoughtful structure and just enough motion to feel alive.',
    glyph: '⟡',
  },
  {
    kicker: 'READY WHEN YOU ARE',
    title: 'Start with one small ritual.',
    body: 'Your workspace adapts around your pace. No setup marathon required.',
    glyph: '↗',
  },
]

export function OnboardingDemo({ motionEnabled }: MobileTemplateProps) {
  const [step, setStep] = useState(0)
  const current = steps[step]

  return (
    <div className="mobile-page onboarding-page">
      <header className="mobile-topbar onboarding-topbar">
        <span>RITUAL</span>
        <button type="button">SKIP</button>
      </header>

      <div className="onboarding-progress">
        {steps.map((_, index) => (
          <span
            key={index}
            className={index <= step ? 'onboarding-progress-active' : ''}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={step}
          className="onboarding-content"
          initial={motionEnabled ? { opacity: 0, x: 34 } : false}
          animate={{ opacity: 1, x: 0 }}
          exit={motionEnabled ? { opacity: 0, x: -26 } : undefined}
          transition={{ duration: motionEnabled ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="onboarding-orb"
            animate={
              motionEnabled
                ? { rotate: [0, 8, -4, 0], scale: [1, 1.04, 0.98, 1] }
                : undefined
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>{current.glyph}</span>
            <i />
            <b />
          </motion.div>
          <p>{current.kicker}</p>
          <h1>{current.title}</h1>
          <p className="onboarding-body">{current.body}</p>
        </motion.section>
      </AnimatePresence>

      <div className="onboarding-footer">
        <div>
          <strong>0{step + 1}</strong>
          <span>/ 03</span>
        </div>
        <button
          type="button"
          onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
        >
          {step === steps.length - 1 ? 'Enter workspace' : 'Continue'}
          <span>→</span>
        </button>
      </div>
    </div>
  )
}
