import type { ComponentType } from 'react'

export type SiteBlockCategory =
  | 'navigation'
  | 'hero'
  | 'story'
  | 'product'
  | 'proof'
  | 'conversion'
  | 'utility'
  | 'custom'

export type SitePageMode = 'scroll' | 'deck' | 'auto'

export type SiteBlockContent = Record<string, unknown>

export interface SiteBlockRenderProps<TContent extends SiteBlockContent> {
  id: string
  variant: string
  content: TContent
  motionEnabled: boolean
}

export interface SiteBlockDefinition<TContent extends SiteBlockContent> {
  kind: string
  label: string
  category: SiteBlockCategory
  description: string
  variants: readonly string[]
  defaultVariant: string
  createDefaultContent: () => TContent
  component: ComponentType<SiteBlockRenderProps<TContent>>
  tags?: readonly string[]
}

export type RegisteredSiteBlockDefinition =
  SiteBlockDefinition<SiteBlockContent>

export interface SiteBlockInstance {
  id: string
  kind: string
  variant?: string
  content?: SiteBlockContent
  motionPackId?: string
}

export interface SitePageRecipe {
  id: string
  name: string
  description?: string
  mode: SitePageMode
  themeId: string
  runtimeProfileId: string
  blocks: readonly SiteBlockInstance[]
}

export interface ResolvedSiteBlock {
  id: string
  kind: string
  variant: string
  content: SiteBlockContent
  motionPackId?: string
  definition: RegisteredSiteBlockDefinition
}

export interface ResolvedSitePage {
  recipe: SitePageRecipe
  blocks: readonly ResolvedSiteBlock[]
}

