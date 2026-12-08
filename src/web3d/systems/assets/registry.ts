import type { AssetKind, AssetManifest, AssetRecord } from './types'

export class AssetRegistry {
  private readonly assets = new Map<string, AssetRecord>()

  loadManifest(manifest: AssetManifest) {
    if (manifest.version !== 1 || !Array.isArray(manifest.assets)) {
      throw new Error('Unsupported asset manifest')
    }
    for (const asset of manifest.assets) {
      if (this.assets.has(asset.id)) {
        throw new Error(`Duplicate asset id: ${asset.id}`)
      }
      this.assets.set(asset.id, asset)
    }
  }

  register(asset: AssetRecord) {
    if (this.assets.has(asset.id)) {
      throw new Error(`Duplicate asset id: ${asset.id}`)
    }
    this.assets.set(asset.id, asset)
  }

  get(id: string) {
    return this.assets.get(id)
  }

  list(type?: AssetKind) {
    const assets = [...this.assets.values()]
    return type ? assets.filter((asset) => asset.type === type) : assets
  }

  search(query: string) {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return this.list()
    return this.list().filter((asset) =>
      [asset.id, asset.path, asset.source, asset.license, ...(asset.tags ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    )
  }
}
