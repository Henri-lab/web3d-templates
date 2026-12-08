# Web3D 客户项目工作流

## 1. 需求拆解

先确认核心视觉目标、目标设备、浏览器范围、首屏加载预算、交互方式和交付日期。将项目拆为场景、素材、动效、交互、UI 和部署六个部分。

## 2. 建立项目

```bash
cd /Users/henrifox/Desktop/codeEx/08-web3d/web3d-templates
npm run create:client -- client-name
cd projects/client-name
npm install
```

不要在素材库根目录直接修改客户专属页面。客户代码放在生成的项目里，成熟能力再回流到素材库。

## 3. 素材先过清单

在制作场景前建立素材表，记录模型格式、贴图尺寸、动画、来源和授权。缺少授权的素材不能进入交付版本。

## 4. 性能预算

默认预算：

- 首屏可交互时间：移动端 4 秒以内，桌面端 2.5 秒以内。
- 首屏传输：移动端 5 MB 以内，桌面端 10 MB 以内。
- 同屏动态光源：不超过 4 个。
- 后处理：低质量设备自动关闭 Bloom 以外的重效果。
- 模型：优先 Draco / Meshopt，贴图优先 KTX2 / WebP。

## 5. 验收

至少验证：

- Chrome、Safari、移动端浏览器
- 低性能设备和 Reduced Motion
- 无 WebGL 或资源加载失败提示
- 键盘操作与文字替代
- 素材授权和第三方依赖清单
- 生产构建

```bash
npm run build
```
