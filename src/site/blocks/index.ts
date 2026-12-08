import { SiteBlockRegistry, defineSiteBlock } from '../registry'
import { CtaBlock } from './CtaBlock'
import { FeatureGridBlock } from './FeatureGridBlock'
import { HeroBlock } from './HeroBlock'
import { ProductShowcaseBlock } from './ProductShowcaseBlock'
import { StoryBlock } from './StoryBlock'

export const heroBlock = defineSiteBlock({
  kind: 'hero',
  label: 'Hero',
  category: 'hero',
  description: '品牌首屏、主标题、核心操作与产品视觉焦点。',
  variants: ['editorial', 'split'],
  defaultVariant: 'editorial',
  createDefaultContent: () => ({
    index: '01',
    eyebrow: 'NEW OBJECT',
    titleLead: 'Presence,',
    titleAccent: 'recomposed.',
    description: 'A new spatial object shaped by light, material and deliberate motion.',
    primaryLabel: 'Explore the object',
    primaryHref: '#',
    secondaryLabel: 'Design notes',
    secondaryHref: '#',
    productCode: 'OBJ. 001',
    edition: 'EDITION 01',
  }),
  component: HeroBlock,
  tags: ['launch', 'brand', 'product'],
})

export const productShowcaseBlock = defineSiteBlock({
  kind: 'product-showcase',
  label: 'Product Showcase',
  category: 'product',
  description: '产品主体、叙事文案与可替换参数规格。',
  variants: ['split', 'stacked'],
  defaultVariant: 'split',
  createDefaultContent: () => ({
    index: '02',
    eyebrow: 'THE OBJECT',
    title: 'A quiet machine for a louder world.',
    description:
      'Every surface is designed to catch ambient light without demanding attention.',
    specs: [
      { label: 'Material', value: 'Recycled alloy' },
      { label: 'Profile', value: '184 × 92 mm' },
      { label: 'Finish', value: 'Soft titanium' },
    ],
    note: 'Designed in Shanghai. Assembled in small batches.',
    pointerLook: {
      enabled: true,
      source: 'window' as const,
      headYawDeg: 22,
      headPitchDeg: 12,
      eyeYawDeg: 8,
      eyePitchDeg: 5,
      damping: 9,
    },
    showTrackingControl: true,
  }),
  component: ProductShowcaseBlock,
  tags: ['product', 'specs', 'editorial'],
})

export const featureGridBlock = defineSiteBlock({
  kind: 'feature-grid',
  label: 'Feature Grid',
  category: 'story',
  description: '把产品能力、服务价值或技术特性组织成可扫描卡片。',
  variants: ['three-column', 'rail'],
  defaultVariant: 'three-column',
  createDefaultContent: () => ({
    eyebrow: 'SYSTEM',
    title: 'Designed as one continuous gesture.',
    description:
      'The physical object, digital interface and motion language share one rhythm.',
    features: [
      {
        index: '01',
        title: 'Adaptive light',
        body: 'A calibrated light field responds to the material and the space around it.',
        meta: 'SENSOR / LIGHT',
      },
      {
        index: '02',
        title: 'Quiet interaction',
        body: 'Controls reveal themselves only when the hand comes close.',
        meta: 'INPUT / PROXIMITY',
      },
      {
        index: '03',
        title: 'Living surface',
        body: 'Micro-texture shifts with the viewing angle instead of reflecting it.',
        meta: 'MATERIAL / OPTICS',
      },
    ],
  }),
  component: FeatureGridBlock,
  tags: ['features', 'grid', 'system'],
})

export const storyBlock = defineSiteBlock({
  kind: 'story',
  label: 'Story',
  category: 'story',
  description: '品牌观点、设计理念和关键数字的组合叙事。',
  variants: ['editorial', 'contrast'],
  defaultVariant: 'editorial',
  createDefaultContent: () => ({
    eyebrow: 'POINT OF VIEW',
    statement: 'The interface disappears. The object remains.',
    body:
      'We removed the rituals of setup and replaced them with a single continuous interaction.',
    signature: 'Aether Design Office / Field Note 014',
    metrics: [
      { value: '1.8 s', label: 'to first response' },
      { value: '92%', label: 'recycled material' },
      { value: '12 yr', label: 'service horizon' },
    ],
  }),
  component: StoryBlock,
  tags: ['manifesto', 'metrics', 'editorial'],
})

export const ctaBlock = defineSiteBlock({
  kind: 'cta',
  label: 'Call to Action',
  category: 'conversion',
  description: '页面收束、预约演示、联系销售或下载资料。',
  variants: ['banner', 'inline'],
  defaultVariant: 'banner',
  createDefaultContent: () => ({
    eyebrow: 'NEXT',
    title: 'Bring the next object into view.',
    description:
      'Launch sites, product stories and spatial demos built from one reusable system.',
    primaryLabel: 'Request the launch deck',
    primaryHref: 'mailto:hello@aether.studio',
    secondaryLabel: 'Start a project',
    secondaryHref: 'mailto:hello@aether.studio?subject=Project',
    footerNote: 'WEB LAB STUDIO / COMMERCIAL SITE RECIPE 01',
  }),
  component: CtaBlock,
  tags: ['contact', 'conversion', 'cta'],
})

export const SITE_BLOCK_DEFINITIONS = [
  heroBlock,
  productShowcaseBlock,
  featureGridBlock,
  storyBlock,
  ctaBlock,
]

export function createBuiltInSiteRegistry() {
  return new SiteBlockRegistry(SITE_BLOCK_DEFINITIONS)
}

