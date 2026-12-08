#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const requestedName = process.argv[2]

if (!requestedName) {
  console.error('Usage: npm run create:module -- <module-id>')
  process.exit(1)
}

const slug = requestedName
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')

if (!slug) {
  console.error('Module id must contain Latin letters or numbers.')
  process.exit(1)
}

const title = slug
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ')

const moduleDir = path.join(sourceRoot, 'src', 'modules', slug)
if (fs.existsSync(moduleDir)) {
  console.error(`Module already exists: ${moduleDir}`)
  process.exit(1)
}

fs.mkdirSync(moduleDir, { recursive: true })
fs.writeFileSync(
  path.join(moduleDir, 'index.ts'),
  `import type { SceneModuleDefinition } from '@/types'
import {
  MATERIAL_PRESETS,
  DEFAULT_MATERIAL,
} from '@/web3d/systems/materials'

const generatedModule: SceneModuleDefinition = {
  id: '${slug}',
  name: '${title}',
  description: '新 Web3D 业务模块。',
  icon: '🧩',
  order: 100,
  createScene: ({ createObject }) => ({
    name: '${title} / 初始场景',
    lightingPreset: 'studio',
    cameraPreset: 'isometric',
    objects: [
      createObject('box', {
        name: '主体',
        position: [0, 0.5, 0],
        material: MATERIAL_PRESETS[0].settings,
      }),
      createObject('cylinder', {
        name: '底座',
        position: [0, 0.25, 0],
        scale: [1.8, 0.5, 1.8],
        material: DEFAULT_MATERIAL,
      }),
    ],
  }),
}

export default generatedModule
`,
)

console.log(`Created src/modules/${slug}`)
console.log('The module is auto-discovered. Run: npm run dev')
