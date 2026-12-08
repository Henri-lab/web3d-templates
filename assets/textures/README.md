# Textures

优先使用 `KTX2` 或 `WebP`，并按照用途拆分：

- `baseColor`
- `normal`
- `roughness`
- `metalness`
- `ao`
- `emissive`

颜色贴图使用 sRGB；法线、粗糙度、金属度和 AO 使用线性颜色空间。可平铺纹理应确认接缝和重复尺度。
