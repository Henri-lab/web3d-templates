# Web3D 素材库

所有可复用素材集中放在这里。素材文件与客户专用素材分开管理：可以复用的进入 `assets/`，不可复用的客户原始文件放在对应客户项目中。

## 目录

| 目录 | 内容 |
| --- | --- |
| `models/` | GLB、GLTF、FBX、OBJ 和碰撞体 |
| `textures/` | PBR 贴图、MatCap、UI 纹理和环境贴图 |
| `hdri/` | 用于环境光和反射的 HDR / EXR |
| `audio/` | 音乐、音效、旁白和环境声 |
| `fonts/` | 页面使用的字体文件 |
| `video/` | 视频纹理、片头和背景视频 |
| `manifests/` | 素材来源、授权和使用方式的元数据 |
| `mobile/` | 移动端布局、动效、参考与页面截图 |

## 命名规则

使用小写 kebab-case，并包含用途或风格：

```text
model:      ancient-jade-seal.glb
texture:    stone-floor-normal.ktx2
hdri:       twilight-studio.hdr
audio:      bronze-door-open.ogg
```

文件名不要使用 `final`、`new`、`copy` 或日期。版本变化使用 Git 管理。

## 入库要求

1. 在 `manifests/assets.json` 记录来源和授权。
2. 优先使用 GLB + KTX2 / WebP，避免直接提交未经压缩的原始工程。
3. 单个素材优先控制在 20 MB 以内；更大的文件应评估 Git LFS。
4. 商用授权不明确的素材不能进入公共或可复用目录。
