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

## 规则检查

分层规则由 `eslint.config.ts` 中的 `app/layer-*` 配置强制执行，违反时 `npm run lint` 会报错。改完代码后运行：

```bash
npm run lint
npm run type-check
```

不要修改或关闭这些 lint 规则来让代码通过；应调整代码所在的层。
