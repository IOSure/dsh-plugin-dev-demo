# dsh-plugin-dev-demo — 最小插件示例

包名 `@local/dsh-plugin-dev-demo`，在「设置 → 插件」里显示为「Hello DSH 徽章」。一个能跑起来的最小 DSH 插件：在输入框下方显示一枚状态徽章，证明插件已被加载。

## 文件分工

| 文件 | 作用 |
| --- | --- |
| `package.json` | 包清单。`dsh.bundle.patch` 声明 bundle 补丁；`dsh.client` 声明浏览器模块入口、平台和依赖的 Client 包；`exports` 暴露 Host 入口、Client 入口、语言包和图标 |
| `cordis.patch.yml` | Loader 补丁。`insert` 往组合里插入一条插件行（`id` 是行名，`name` 是提供插件的包） |
| `index.js` | Host 侧插件入口。导出 `apply(ctx, config)`；这里故意留空，因为界面完全由客户端绘制 |
| `client.js` | 浏览器侧模块。`window.__ModuleLoader__.load({ id, factory })` 只登记惰性工厂，工厂返回 Cordis 插件对象 `{ inject, apply }` |
| `locale/*.json` | 插件在「设置 → 插件」里的标题、描述和详情文档；`zh.json` 与 `en.json` 是基线语言 |
| `docs/` | 详情页的单图文档与配图 |
| `icon.svg` | 插件行图标（36×36） |

## 关键点

- **装进的是 profile，不是当前会话。** 安装后所有会话都有这个插件，重启后仍在。
- **Host 与 Client 是两个入口。** `index.js` 跑在 Node 侧，能力是工具、服务、路由；`client.js` 跑在浏览器里，能力是槽位、界面。本次示例只需要后者。
- **资源随插件销毁。** `ctx.effect()` 与 `ctx.slots.inject()` 返回的清理函数由 Cordis 管理，插件停用或热更新时自动释放。
- **文案走 locale 服务。** 不要硬编码可见文本；注册命名空间，槽位条目声明 `locale: NS`，组件从 props 拿到 `t`。
- **样式只用主题 token。** 例如 `--dsw-alias-label-secondary`、`--dsw-alias-bg-layer-2`，亮色/暗色主题自动适配。

## 安装

设置 → 插件 → 添加插件 → 填入本目录的绝对路径（例如 `/Users/reixu/Documents/Projects/DeepSeek Harness插件开发/dsh-plugin-dev-demo`）；或让 Agent 用 `plugin_manager` 的 `install_bundle` 安装绝对路径。装好后刷新页面，打开任意已有会话即可看到徽章——空白首页不渲染输入框下方的状态行。

## 卸下

设置 → 插件里停用该 bundle，或在插件页移除；也可以让 Agent 用 `plugin_manager` 的 `remove_bundle`。

## 改造方向

- 改文案：`client.js` 的 `dictionaries` 与 `locale/*.json`。
- 换位置：把 `conversation.composer.dock` 换成别的已声明槽位（槽位清单见 `@deepseek-ai/dsh-client-ui-conversation` 的 `src/client/contract/slots.ts`）。
- 加 Host 能力：在 `index.js` 里导出 `inject = ['tools']`，用 `ctx.tools.register(defineTool({ ... }))` 注册工具；`defineTool` 来自 `@deepseek-ai/dsh-tools`，随 dsh 安装提供，无需在清单里声明依赖。

## 限制

- 只是装饰：不读写会话内容，也不发起模型请求。
- 手写 `client.js` 直接使用 `window.__ModuleLoader__.load`；若改用 TypeScript/JSX，需要自备构建产出同样格式的产物。

## 许可

MIT，见 [LICENSE](LICENSE)。
