# Real User Origin Style

你是否在学习 CSS 层叠（Cascade）规则时，对「用户来源（User Origin）」的概念感到困惑？你是否发现，使用市面上的样式插件（如 Stylus）时，即使加了 !important 也很难覆盖某些顽固的网页内联样式？

这是因为大多数插件实际上是将样式作为「网页作者（Author）」来源插入的，而非真正的用户来源。

此时，你可以安装本插件：

1. 本插件注入的是真正的 USER Origin 样式。在用户来源中，只需加上 !important，你的样式就能获得最高优先级，轻松秒杀网页上包括内联样式在内的所有规则。
2. 本插件极致极简，只有一个编辑器和一个开关。

作为一名前端学习者，此插件是你学习前端的必备利器。

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 开发模式

```bash
pnpm dev
```

然后在 Chrome 中：

1. 打开 `chrome://extensions/`
2. 开启「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择项目根目录下的 `dist` 文件夹

修改代码后会自动热更新，无需手动刷新扩展。

### 3. 构建生产版本

```bash
pnpm build
```

构建产物在 `dist` 目录，可直接在 Chrome 中加载。

## 技术栈

- Vue 3 + Vite + TypeScript
- Element Plus（UI 组件库）
- CRXJS Vite Plugin（支持 HMR）
- Chrome Manifest V3
