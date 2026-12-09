# 项目规范

Vue 3 + Vite + TypeScript + Pinia + Vue Router。导入统一使用 `@/` 别名。

## 分层结构

`src/` 下的界面代码分为四层，依赖只能从上往下：

```
views  →  features  →  widgets  →  components
```

| 目录 | 职责 | 可以依赖 | 禁止 |
| --- | --- | --- | --- |
| `src/views/` | 路由页面与逻辑：取数据、调用 stores、使用 router、处理事件 | `features`、`stores`、`router`、`vue-router`、`pinia` | 直接引入 `components`、`widgets`；写大段模板 |
| `src/features/` | 纯视图渲染：按业务模块组织页面里的内容区块 | `widgets`、`components`、同一业务模块内的其他 features | 引入 `views`、`stores`、`router`、`vue-router`、`pinia`；调用 `fetch` |
| `src/widgets/` | 复合型组件：由多个基础组件组合而成、可跨业务复用 | `components`、其他 `widgets` | 引入 `views`、`features`、`stores`、`router`、`vue-router`、`pinia`；调用 `fetch` |
| `src/components/` | 复用组件：最基础、与业务无关的组件和图标 | 其他 `components` | 引入其他任何层、`stores`、`router`、`vue-router`、`pinia`；调用 `fetch` |

## 编写要求

- **views**：模板只负责拼装 features，例如 `<HomeContent :list="list" @select="onSelect" />`。数据、状态、请求、跳转都写在这里，通过 props 传给 features，通过事件接收交互。
- **features**：放在 `src/features/<业务模块>/` 下，例如 `src/features/home/`。只接收 props、只发出 emits，不持有业务数据，不做请求或跳转。
- **widgets**：必须能脱离具体业务使用，数据全部来自 props，交互全部通过 emits 抛出。只允许组件内部的纯界面状态，例如展开/收起。
- **components**：保持原子化，不包含业务文案和业务逻辑。
- 新增文件前先判断它属于哪一层；拿不准时，按"有没有逻辑 → views；是不是某个业务专用 → features；是不是多个组件的组合 → widgets；否则 → components"来判断。
- 不要为了绕过限制而把逻辑塞进 composable 再在下层调用；需要的数据由 views 准备好往下传。

## 屏幕自适应

设计稿宽度 390px。字体、宽高、间距随屏幕宽度等比缩放，屏幕宽 440px 后停止放大（大屏手机铺满，平板和桌面保持 440px）。

- 样式里**直接写设计稿上的 px**，构建时 `postcss-pxtorem`（配置在 `vite.config.ts`）会换算成 rem。不要手动写 rem、vw。
- `1px` 不会被换算，用于细边框。需要保持固定像素、不随屏幕缩放的值，把单位写成大写 `PX`，并在该声明上一行加 `/* prettier-ignore */`，否则 Prettier 会把它改回小写 `px`：

  ```css
  /* prettier-ignore */
  border-width: 2PX;
  ```
- 只有 CSS（含 `.vue` 的 `<style>`）会被换算；模板里的行内样式（`:style`）不会，尽量用 class 代替行内 px。
- 根字号定义在 `src/assets/base.css` 的 `html { font-size }`，不要在别处修改 `html` 的字号。

## 主题与设计变量

所有颜色、字号、字重、圆角都来自 CSS 变量（前缀 `--ep-`），定义在 `src/styles/`：

| 文件 | 内容 |
| --- | --- |
| `src/styles/tokens.css` | 与主题无关：`--ep-values-*`、字号、字重、圆角、字体、黑白透明度色 |
| `src/styles/themes/<主题名>.css` | 某个主题的色板、语义变量和组件变量，选择器为 `[data-theme='<主题名>']` |
| `src/styles/index.css` | 引入以上文件 |
| `src/stores/theme.ts` | 主题列表 `THEMES` 与当前主题 store `useThemeStore()` |

变量分三层，业务代码只能用后两层：

1. **色板（基础值）**：`--ep-primary-primary-500`、`--ep-neutral-gray-gray-l03`、`--ep-values-16` 等，只在变量文件内部被引用。
2. **语义变量**：`--ep-color-text-*`、`--ep-color-background-*`、`--ep-color-border-*`、`--ep-color-icon-*`、`--ep-font-size-*`、`--ep-font-weight-*`、`--ep-border-radius-*`、`--ep-dynamic-*`。
3. **组件变量**：`--ep-color-btn-*` 等，只在对应组件中使用。

编写要求：

- 组件、features、widgets 中**不要直接写颜色值**（`#xxx`、`rgb()`、`hsl()` 等），也不要引用色板变量；找不到合适的语义变量时，先在主题文件里新增语义变量，并在所有主题中都定义它。
- 字号、字重、圆角优先用对应的语义变量，不要随手写数值。
- 变量名一律小写、用 `-` 连接。
- 新增主题：复制 `src/styles/themes/deep-sea-teal.css`，改名并把选择器改为 `[data-theme='<主题名>']`，在 `src/styles/index.css` 中引入，在 `src/stores/theme.ts` 的 `THEMES` 中登记。新主题必须定义默认主题里的全部变量。
- 切换主题通过 `useThemeStore().setTheme()`，只能在 views（或 App.vue）中调用。

### 主题作用范围

主题只作用于 `App.vue` 中的 `.page` 内容区（它绑定了 `data-theme`）。`body` 和两侧 `aside` 是"应用外壳"，用来放主题控制面板，**不使用 `--ep-` 主题变量**，而是使用 `tokens.css` 中与主题无关的 `--app-shell-*` 变量，这样切换主题时它们保持不变，并与内容区形成颜色区分。

- `.page` 内的代码（views、features、widgets、components）用 `--ep-` 变量。
- 两侧控制面板用 `--app-shell-*` 变量；在 `.page` 外使用 `--ep-` 主题颜色变量会取不到值。
- 用 `<Teleport>` 渲染弹窗等内容时，目标必须在 `.page` 内部，或给弹窗容器也绑定 `data-theme`，否则取不到主题变量。

## 规则检查

分层规则由 `eslint.config.ts` 中的 `app/layer-*` 配置强制执行，违反时 `npm run lint` 会报错。改完代码后运行：

```bash
npm run lint
npm run type-check
```

不要修改或关闭这些 lint 规则来让代码通过；应调整代码所在的层。
