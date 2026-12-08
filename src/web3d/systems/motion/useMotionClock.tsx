import { createContext, useContext, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import type { ObjectMotionSettings } from '../../core/types'

const MotionClockContext = createContext({
  isPlaying: true,
  speed: 1,
})

export function MotionClockProvider({
  children,
  isPlaying,
  speed,
}: {
  children: ReactNode
  isPlaying: boolean
  speed: number
}) {
  return (
    <MotionClockContext.Provider value={{ isPlaying, speed }}>
      {children}
    </MotionClockContext.Provider>
  )
}

export function useMotionClock(motion: ObjectMotionSettings) {
  const phaseRef = useRef(0)
  const { isPlaying, speed } = useContext(MotionClockContext)

  useFrame((_, delta) => {
    if (isPlaying && motion.enabled) {
      phaseRef.current += delta * speed * motion.speed
    }
  })

  return phaseRef
}
