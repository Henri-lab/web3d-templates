import type { ComponentType } from 'react'

export type MobileWorkspaceTarget = 'web' | 'miniapp' | 'native'

export interface MobileTemplateProps {
  motionEnabled: boolean
}

export interface MobileLayoutDefinition {
  id: string
  title: string
  subtitle: string
  category: string
  tags: string[]
  accent: string
  component: ComponentType<MobileTemplateProps>
}

export interface MotionPattern {
  id: string
  title: string
  description: string
  duration: string
  easing: string
  tags: string[]
}

export interface PlatformTarget {
  id: MobileWorkspaceTarget
  label: string
  stack: string
  note: string
}

export interface ReferenceLink {
  title: string
  url: string
  note: string
}
