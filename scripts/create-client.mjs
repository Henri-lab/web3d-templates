#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const requestedName = process.argv[2]

if (!requestedName) {
  console.error('Usage: npm run create:client -- <project-name>')
  process.exit(1)
}

const slug = requestedName
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')

if (!slug) {
  console.error('Project name must contain at least one letter or number.')
  process.exit(1)
}

const projectsRoot = path.join(sourceRoot, 'projects')
const target = path.join(projectsRoot, slug)

if (fs.existsSync(target)) {
  console.error(`Project already exists: ${target}`)
  process.exit(1)
}

const excludedTopLevel = new Set(['.git', 'node_modules', 'dist', 'coverage', 'projects'])

fs.mkdirSync(target, { recursive: true })
for (const entry of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
  if (excludedTopLevel.has(entry.name)) continue
  fs.cpSync(path.join(sourceRoot, entry.name), path.join(target, entry.name), {
    recursive: true,
  })
}

const packagePath = path.join(target, 'package.json')
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'))
packageJson.name = slug
fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`)

fs.writeFileSync(
  path.join(target, 'client.project.json'),
  `${JSON.stringify(
    {
      name: slug,
      createdAt: new Date().toISOString(),
      source: 'web3d-templates',
    },
    null,
    2,
  )}\n`,
)

console.log(`Created ${path.relative(sourceRoot, target)}`)
console.log(`Next: cd projects/${slug} && npm install && npm run dev`)
