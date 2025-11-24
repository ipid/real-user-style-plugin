# Real User Origin Style

基于 Vue 3 + Vite + TypeScript + Element Plus 的 Chrome 扩展开发项目。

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
