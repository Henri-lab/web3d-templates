# Design Token System

## Source Of Truth

唯一来源：

`src/design-system/tokens/tokens.json`

生成命令：

```bash
npm run tokens:build
```

`predev` 和 `prebuild` 会自动执行，避免生成文件过期。

生成结果：

- `src/design-system/generated/tokens.css`：运行时 CSS Variables。
- `src/design-system/generated/_tokens.scss`：SCSS 变量桥接。
- `src/design-system/generated/tokens.ts`：ThemeProvider、Three.js 和 Canvas 使用的类型化 Token。

不要直接编辑 `generated/` 中的文件。

## Layers

```text
primitive
  color / space / radius / font / motion
      ↓
semantic themes
  color.bg / color.text / color.border / color.accent / shadow / motion
      ↓
CSS Variables
  --ds-color-bg-panel / --ds-motion-duration-fast
      ↓
CSS / SCSS / Tailwind / ThemeProvider / Three.js
```

## Runtime Themes

主题通过根节点属性切换：

```html
<html data-theme="studio-light">
```

ThemeProvider 会持久化用户选择，并通过 `useTheme()` 提供：

- 当前主题名。
- 解析后的类型化 Token。
- `setTheme()`。
- `toggleTheme()`。

Canvas 不直接解析 CSS 字符串，而是通过 `useTheme().tokens` 使用同一套主题值。

## SCSS Rules

SCSS 变量必须映射到 CSS Variable：

```scss
@use '../design-system/generated/tokens' as t;

.panel {
  color: t.$ds-color-text-primary;
  background: t.$ds-color-bg-panel;
}
```

SCSS 可以用于：

- mixin
- 响应式断点
- 复杂选择器组织
- 数学函数

SCSS 不得保存主题色真值，因为编译后无法运行时切换。

## Component Rules

1. 静态样式不得直接写十六进制颜色。
2. 背景、文字、边框、强调色和状态色必须使用语义 Token。
3. 间距、圆角、字体和动效参数使用 Token。
4. 内联 `style` 只用于场景用户数据、图表高度等真正动态的值。
5. Tailwind 配置只映射到 CSS Variable，不复制具体颜色。
6. 新主题必须实现相同语义结构，`tokens.test.ts` 会检查契约是否完整。

## Motion Tokens

运动值继续遵循同一套 Token 流：

- 时长：`duration-instant/fast/normal/slow/cinematic`。
- 缓动：`ease-standard/emphasized/linear`。
- 位移：`distance-sm/md/lg`。
- 交错：`stagger-tight/base/loose`。

页面只引用语义 Timing Preset，例如 `hero`、`enter-primary`。具体毫秒数、缓动实现和位移单位由 Motion Adapter 解析，不进入页面业务代码。

## Migration Status

已完成：

- Token 构建链和双主题。
- ThemeProvider、持久化和主题切换。
- SCSS 桥接与 Sass 支持。
- Workbench 外壳、工具栏、面板、输入框、状态栏的主要语义颜色。
- Mobile UI Lab 外壳的主要语义颜色。
- Three.js 选中、碰撞、测量和 Gizmo 颜色桥接。

后续：

- 把移动端模板插图色收口为局部 component tokens。
- 把剩余装饰性颜色迁移为局部主题变量。
- 把移动端模板剩余动效迁移到声明式 Motion Plan。
- 增加 CI 检查，禁止 Token/图案预设之外新增静态颜色。
