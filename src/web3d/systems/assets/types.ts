export type AssetKind = 'model' | 'texture' | 'hdri' | 'audio' | 'font' | 'video'

export interface AssetRecord {
  id: string
  type: AssetKind
  path: string
  source: string
  license: string
  attribution?: string
  tags?: string[]
}

export interface AssetManifest {
  version: 1
  assets: AssetRecord[]
}
