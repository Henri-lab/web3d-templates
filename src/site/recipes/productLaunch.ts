import type { SitePageRecipe } from '../types'

export const productLaunchRecipe: SitePageRecipe = {
  id: 'product-launch-01',
  name: 'Aether / Product Launch',
  description: 'Editorial technology launch with product story, feature system and CTA.',
  mode: 'scroll',
  themeId: 'studio-dark',
  runtimeProfileId: 'web-default',
  blocks: [
    {
      id: 'launch-hero',
      kind: 'hero',
      variant: 'editorial',
      motionPackId: 'editorial-enter',
      content: {
        index: '01',
        eyebrow: 'AETHER OBJECTS / 2027',
        titleLead: 'Presence,',
        titleAccent: 'recomposed.',
        description:
          'A spatial instrument shaped by calibrated light, honest materials and motion you can feel rather than see.',
        primaryLabel: 'Explore Aether One',
        primaryHref: 'mailto:hello@aether.studio?subject=Aether%20One',
        secondaryLabel: 'Read the design notes',
        secondaryHref: 'mailto:hello@aether.studio?subject=Design%20notes',
        productCode: 'OBJ. 001 — AETHER ONE',
        edition: 'EDITION 01 / 120',
      },
    },
    {
      id: 'aether-object',
      kind: 'product-showcase',
      variant: 'split',
      motionPackId: 'product-reveal',
      content: {
        index: '02',
        eyebrow: 'THE OBJECT',
        title: 'A quiet machine for a louder world.',
        description:
          'Aether One reads the room before it asks for your attention. Its surface catches ambient light and turns it into a soft spatial signal.',
        specs: [
          { label: 'Material', value: 'Recycled alloy' },
          { label: 'Profile', value: '184 × 92 mm' },
          { label: 'Finish', value: 'Soft titanium' },
          { label: 'Response', value: '< 1.8 seconds' },
        ],
        note: 'Designed in Shanghai. Assembled in small batches.',
        pointerLook: {
          enabled: true,
          source: 'window',
          headYawDeg: 24,
          headPitchDeg: 13,
          eyeYawDeg: 9,
          eyePitchDeg: 5,
          damping: 8,
        },
        showTrackingControl: true,
      },
    },
    {
      id: 'aether-system',
      kind: 'feature-grid',
      variant: 'three-column',
      motionPackId: 'stagger-grid',
      content: {
        eyebrow: 'ONE CONTINUOUS SYSTEM',
        title: 'Designed as one continuous gesture.',
        description:
          'The object, interface and movement language are generated from the same visual grammar.',
        features: [
          {
            index: '01',
            title: 'Adaptive light',
            body:
              'A calibrated light field responds to the material and the space around it.',
            meta: 'SENSOR / LIGHT',
          },
          {
            index: '02',
            title: 'Quiet interaction',
            body:
              'Controls reveal themselves only when the hand comes close, then disappear again.',
            meta: 'INPUT / PROXIMITY',
          },
          {
            index: '03',
            title: 'Living surface',
            body:
              'Micro-texture shifts with the viewing angle instead of reflecting it.',
            meta: 'MATERIAL / OPTICS',
          },
        ],
      },
    },
    {
      id: 'aether-story',
      kind: 'story',
      variant: 'contrast',
      motionPackId: 'editorial-story',
      content: {
        eyebrow: 'POINT OF VIEW',
        statement: 'The interface disappears. The object remains.',
        body:
          'We removed the rituals of setup and replaced them with one continuous interaction that begins before the screen wakes.',
        signature: 'Aether Design Office / Field Note 014',
        metrics: [
          { value: '1.8 s', label: 'to first response' },
          { value: '92%', label: 'recycled material' },
          { value: '12 yr', label: 'service horizon' },
        ],
      },
    },
    {
      id: 'aether-contact',
      kind: 'cta',
      variant: 'banner',
      motionPackId: 'conversion-banner',
      content: {
        eyebrow: 'NEXT',
        title: 'Bring the next object into view.',
        description:
          'Launch sites, product stories and spatial demos built from one reusable system.',
        primaryLabel: 'Request the launch deck',
        primaryHref: 'mailto:hello@aether.studio?subject=Launch%20deck',
        secondaryLabel: 'Start a project',
        secondaryHref: 'mailto:hello@aether.studio?subject=Project',
        footerNote: 'WEB LAB STUDIO / COMMERCIAL SITE RECIPE 01',
      },
    },
  ],
}

