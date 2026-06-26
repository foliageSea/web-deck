# Web Deck

`web-deck` 是一个可复用的 WebOS 桌面模板，基于 Vue 3、TypeScript、Vite、Pinia、Naive UI 和 UnoCSS。

## 特性

- 通用欢迎页
- 桌面背景与主题切换
- Dock 应用启动器
- 多窗口打开、聚焦、拖拽、缩放、最小化、最大化和关闭
- `Ctrl + Tab` 窗口切换器
- 示例应用：仪表盘、便签、浏览器、设置
- 无后端 API 绑定，适合二次开发成独立产品

## 开发

```bash
pnpm install
pnpm dev
```

构建：

```bash
pnpm build
```

类型检查：

```bash
pnpm typecheck
```

## 新增应用

1. 在 `src/apps/` 下创建 Vue 组件。
2. 在 `src/apps/registry.ts` 注册应用。
3. 设置 `id`、`title`、`icon`、默认窗口尺寸。

示例：

```ts
export const desktopApps = {
  myApp: {
    component: markRaw(MyApp),
    icon: 'app',
    id: 'myApp',
    title: '我的应用',
    width: 900,
    height: 600,
  },
}
```

## 目录结构

```text
src/
  apps/             示例与业务应用
  components/
    common/         通用组件
    os/             WebOS 桌面壳组件
  lib/              全局基础设施
  stores/           Pinia 状态
  types/            类型定义
```

## 与 HostDeck 的区别

`web-deck` 只保留通用 WebOS 体验，不包含 SSH、文件管理、Docker、终端、监控等 HostDeck 业务模块。
