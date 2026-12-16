# 项目规范

Vue 3 + Vite + TypeScript + Pinia + Vue Router。导入统一使用 `@/` 别名。

## 分层结构

`src/` 下的界面代码分为四层，依赖只能从上往下：

```
views  →  features  →  widgets  →  components
```

| 目录 | 职责 | 可以依赖 | 禁止 |
| --- | --- | --- | --- |
| `src/views/` | 路由页面与逻辑：取数据、调用 stores、使用 router、处理事件 | `features`、`stores`、`router`、`i18n`、`vue-router`、`pinia`、`vue-i18n` | 直接引入 `components`、`widgets`；写大段模板 |
| `src/features/` | 纯视图渲染：与 views 一一对应，`features/<页面>/` 存放该页面的视图 | `widgets`、`components`、本页面目录下的 features、`features/common`、`vue-i18n` 的 `useI18n` | 引入 `views`、`stores`、`router`、`i18n`、`vue-router`、`pinia`、`vue-i18n` 的其他导出；调用 `fetch` |
| `src/widgets/` | 组合部件：由多个基础组件组合而成、可跨业务复用；每个部件一个目录，可有多种样式 | `components`、其他 `widgets` | 引入 `views`、`features`、`stores`、`router`、`i18n`、`vue-router`、`pinia`、`vue-i18n`；调用 `fetch` |
| `src/components/` | 复用组件：最基础、与业务无关的组件和图标 | 其他 `components` | 引入其他任何层、`stores`、`router`、`i18n`、`vue-router`、`pinia`、`vue-i18n`；调用 `fetch` |

## 编写要求

- **views**：模板只渲染对应的视图入口，例如 `<HomeFeature :list="list" @select="onSelect" />`。数据、状态、请求、跳转都写在这里，通过 props 传给 features，通过事件接收交互。
- **features**：放在与页面对应的 `src/features/<页面>/` 下（见下文「views 与 features 的对应关系」）。只接收 props、只发出 emits，不持有业务数据，不做请求或跳转。
- **widgets**：必须能脱离具体业务使用，数据全部来自 props，交互全部通过 emits 抛出。只允许组件内部的纯界面状态，例如展开/收起。目录结构见下文「组合部件的目录与样式」。
- **components**：保持原子化，不包含业务文案和业务逻辑。
- 新增文件前先判断它属于哪一层；拿不准时，按"有没有逻辑 → views；是不是某个业务专用 → features；是不是多个组件的组合 → widgets；否则 → components"来判断。
- 不要为了绕过限制而把逻辑塞进 composable 再在下层调用；需要的数据由 views 准备好往下传。

### views 目录约定

- 一个页面一个目录，页面文件固定命名为 `index.vue`；目录名用小写短横线，不加 `View` 后缀，例如 `src/views/login/index.vue`。
- 子页面放在父页面目录下，目录层级与路由嵌套一致。首页框架（带底部导航栏）是 `src/views/main/index.vue`，底部导航的每个子页放在 `src/views/main/tabs/<name>/index.vue`，`<name>` 与路由 name 一致。
- 页面专属的非组件代码（如类型、常量）可以放在该页面目录下；页面内容组件仍放到 `features`。
- 在路由中用 `@/views/...` 引入，引入名用 `XxxPage`（顶层页面）或 `XxxTab`（底部导航子页），例如 `import MainPage from '@/views/main/index.vue'`。

```
src/views/
└── main/
    ├── index.vue          # 首页框架：底部导航栏 + 子页出口
    └── tabs/
        ├── home/index.vue
        ├── bonuses/index.vue
        └── ...
```

### views 与 features 的对应关系

每个页面 `src/views/<页面>/index.vue` 都有一个同路径的视图入口 `src/features/<页面>/index.vue`：

```
src/views/main/index.vue             ↔  src/features/main/index.vue
src/views/main/tabs/home/index.vue   ↔  src/features/main/tabs/home/index.vue
```

- **页面只渲染自己的视图入口**：`views/<页面>/index.vue` 只能从 features 引入 `features/<页面>/index.vue` 这一个文件，引入名用 `XxxFeature`，例如 `import HomeFeature from '@/features/main/tabs/home/index.vue'`。页面上的其他区块都在视图入口里组合。
- **页面专属区块放在视图入口旁边**：例如首页轮播放 `features/main/tabs/home/HomeBanner.vue`，由 `features/main/tabs/home/index.vue` 引入。区块文件用多单词的 PascalCase 命名。
- **features 之间的引用范围**：`features/<页面>/` 下的文件只能引入本页面目录下的视图和 `features/common`，不能引入其他页面的视图。需要在多个页面复用时，移到 `features/common`；如果与业务无关，考虑做成 `widgets`。
- **两个例外目录**不对应页面：
  - `features/common/`：多个页面共用的视图，例如 `PagePlaceholder`。只能引入 `features/common`。
  - `features/shell/`：应用外壳（`App.vue` 两侧面板）的视图，例如 `ThemeSwitcher`、`LocaleSwitcher`。可以引入 `features/common` 和 `features/shell`。
- **新增页面**：同时创建 `views/<页面>/index.vue` 和 `features/<页面>/index.vue`，并在路由中登记。

以上规则由自定义 lint 规则 `app/view-feature-mapping`（`eslint/rules/view-feature-mapping.ts`）检查：页面文件不叫 `index.vue`、缺少视图入口、页面引入了其他 features、跨页面引用、features 下出现没有对应页面的目录，都会报错。

### 组合部件的目录与样式

组合部件按使用范围**分组**，每个部件一个目录，同一个部件可以有多种样式（不同的外观或布局），用编号区分。部件和样式**按目录约定自动注册**，不需要手动登记：

```
src/widgets/
├── registry.ts                 # 自动收集全部部件和样式（import.meta.glob），提供 WIDGETS、resolveWidget() 和配置项类型
├── common/                     # 分组：多个页面共用的部件
│   ├── tab-bar/                # 部件 "common/tab-bar"
│   │   ├── types.ts            # 各样式共用的 props / 事件类型
│   │   ├── 1.vue               # 样式 1（凸起式，Figma 设计稿）
│   │   └── 2.vue               # 样式 2（插画式，金辉绿设计稿）
│   └── module-placeholder/     # 部件 "common/module-placeholder"：模块实现之前的占位块
├── home/                       # 分组：首页专用的部件
│   ├── top-nav/                # 部件 "home/top-nav"
│   ├── promo-grid/
│   │   ├── types.ts
│   │   ├── 1.vue … 5.vue
│   │   └── parts/              # （可选）样式内部用的子组件，不会被当成样式
│   └── ...
├── bonuses/                    # 分组：优惠页专用的部件，如分类标签、活动列表
│   └── ...
└── drawer/                     # 分组：抽屉（侧边菜单）内容专用的部件，如账户栏、活动入口、社交账号栏
    └── ...
```

- **分组**：`src/widgets/<分组>/<部件>/`。`home/` 放首页专用的部件，`bonuses/` 放优惠页专用的部件，`drawer/` 放抽屉内容专用的部件，`common/` 放多个页面共用的部件（如底部导航、抽屉容器、内页顶栏 `common/page-header`、占位块）；以后其他页面的专用部件新建对应的分组目录（如 `share/`）。拿不准时，只在一个页面用到就放该页面的分组，多个页面都用到就放 `common/`。
- **目录**：分组和部件的目录名都用小写短横线；`src/widgets/` 下只允许 `registry.ts` 和分组目录，分组目录下只允许部件目录。
- **部件名**：带分组前缀的 `"<分组>/<部件>"`，例如 `'home/top-nav'`、`'common/tab-bar'`，配置里的 `widget`、features 里按部件名区分时都用这个完整名称。
- **分组之间的依赖**：`common/` 的部件只能引用 `common/`；页面分组（如 `home/`）的部件只能引用本分组和 `common/`，不能引用别的页面分组。需要跨页面复用时，移到 `common/`。
- **样式文件**：部件目录第一层的 `.vue` 都是样式，用编号命名：`1.vue`、`2.vue`……编号就是配置里的 `variant`。
- **样式可互换**：同一部件的所有样式接收相同的 props、发出相同的事件（定义在 `types.ts`），切换样式时不需要改任何传参。
- **布局**：部件可以有多种布局（如热门厂商 `home/provider-cards` 的滑动 / 平铺），与样式是两个维度：每个样式都要支持全部布局。在 `types.ts` 中导出 `LAYOUTS`（布局名数组，第一项是默认布局），样式通过 `layout` prop 接收；`registry` 自动收集，左侧面板在样式选项下面列出布局选项，显示名称写在每种语言的 `widgets.<分组>.<部件>.layouts.<布局名>`（缺少时显示布局名）。只在部件需要由配置或面板选择布局时导出 `LAYOUTS`；由数据决定形状的（如分类卡片按分类类型切换 `layout`）不要导出。首页模块和公共部件（`PAGE_LAYOUT.layout`，如抽屉 `common/drawer` 的左弹出 / 右弹出）都支持布局。
- **宽度**：部件需要由配置或面板调宽度时，在 `types.ts` 中导出 `WIDTH = { min, max, step, default }`（容器宽度的百分比，如抽屉 10 ~ 100、每 10 一档、默认 100），样式通过 `width` prop 接收；`registry` 自动收集（`hasWidth()`、`widthOf()`），左侧面板在布局选项下面显示宽度滑条。目前只对公共部件有效。
- **展示状态**：同一样式需要切换展示状态时，在 `types.ts` 中导出 `STATES`，第一项为默认值。页面通过 `stateOf()` 读取配置，作为 `state` prop 传给部件；面板在第三栏显示状态选项和缩略图。状态文案写在 `widgets.<分组>.<部件>.states.<状态名>`，非默认状态用模块参数 `!状态名` 保存，例如 `profileModules=vip!max-level`。
- **字重不继承**：`src/assets/base.css` 给每个元素都设了 `font-weight: normal`，字重只写在父元素上时子元素不会继承，要写在显示文字的元素本身（如 `.headline > span`）。
- **按主题着色的图标**：设计稿里只是纯色形状的图标（如抽屉快捷链接、在线客服图标）不要按原色用 `<img>`，改用遮罩：元素背景用语义变量（如 `--ep-color-icon-brand-primary`），图标作为 `mask-image`。图标地址来自 props 时在 script 里拼成 `` `url("${icon}")` `` 再绑到 `:style`：小图标会被 Vite 内联成带单引号的 data URL，`url()` 不加双引号时整条样式无效。
- **按需加载**：每个样式单独打包，第一次渲染到时才下载。因此样式组件的 CSS 会晚于使用方插入，**不要在 features 里给 `<component :is>` 的根元素写定位、尺寸等样式**（会被样式组件自己的根样式覆盖），需要时包一层容器，把样式写在容器上。
- **新增样式**：在部件目录添加下一个编号的 `.vue` 文件即可。样式不单独起名，面板中统一叫「样式 N」（`shell.variantN`，只给读屏用），靠缩略图区分。
- **新增组合部件**：新建 `src/widgets/<分组>/<部件>/`，放入 `types.ts` 和至少一个样式文件 `1.vue`，在每种语言的 `widgets.<分组>.<部件>.name` 中添加部件名称。

以上目录规则由自定义 lint 规则 `app/widget-structure`（`eslint/rules/widget-structure.ts`）检查：`src/widgets/` 下出现 `registry.ts` 以外的文件、分组目录下直接放文件、分组或部件目录名不是小写短横线、样式文件不是编号命名、从部件目录外直接引入样式或内部文件（应通过 `registry` 和 `types`）、跨分组引用（`common` 引用页面分组，或页面分组之间互相引用），都会报错。

### 页面布局配置

页面由哪些组合部件组成、用哪个样式、按什么顺序排列，统一写在 `src/config/page-layout.ts`：

```ts
export const PAGE_LAYOUT: PageLayoutConfig = {
  // 所有底部导航子页共用、位置固定的部件；props 由页面框架 features/main 提供
  layout: {
    tabBar: { widget: 'common/tab-bar', variant: 1 },
    // 抽屉（侧边菜单）：由首页顶部导航栏的菜单按钮打开，打开状态在 src/stores/drawer.ts
    drawer: { widget: 'common/drawer', variant: 1 },
  },
  // 首页模块分两组，每组按数组顺序从上到下渲染；同一部件可以出现多次，各自带不同的 props
  home: {
    // 顶部区：吸附在页面顶部，不随内容滚动
    header: [
      { id: 'pwa', widget: 'common/module-placeholder', variant: 2, props: { title: { i18n: 'home.header.pwa' }, height: 50 } },
      { id: 'top-nav', widget: 'common/module-placeholder', variant: 2, props: { title: { i18n: 'home.header.topNav' }, height: 50 } },
    ],
    // 内容模块：顶部区下方，随页面滚动
    modules: [
      { id: 'games-hot', widget: 'common/module-placeholder', variant: 2, props: { title: { i18n: 'home.modules.gamesHot' }, height: 898 } },
      { id: 'games-pg', widget: 'common/module-placeholder', variant: 2, props: { title: { i18n: 'home.modules.gamesPg' }, height: 566 } },
    ],
  },
  // 抽屉的内容模块：写法与首页内容模块相同，按数组顺序从上到下渲染，最后一个模块的容器占满剩余高度
  drawerModules: [
    { id: 'account', widget: 'drawer/account', variant: 1, props: { balanceLabel: { i18n: 'drawer.account.balance' }, ... } },
    { id: 'socials', widget: 'drawer/social-bar', variant: 1 },
  ],
}
```

- **配置项**：`widget` 是带分组的部件名（如 `'home/top-nav'`），`variant` 是样式编号，`id` 在整个首页（两组合计）中唯一，`enabled: false` 表示默认不显示（仍出现在面板中，可勾选），`sticky: true` 表示吸顶（只对内容模块有效，滚动到顶部区下方后停住，如分类导航），`source` 是运行时数据的来源 key（如游戏分类 `'hot'`，features 按它从页面提供的数据中取对应的一份，让同一部件的多个实例各显示各的数据；不传给部件），`layout` 是布局名（只对导出了 `LAYOUTS` 的部件有效，不写时用默认布局，由 features 作为 `layout` prop 传给部件），`props` 原样传给部件。公共部件（`layout` 里的槽位，类型 `SlotConfig`）只有 `widget`、`variant`，以及可选的 `layout` 和 `width`（宽度百分比，只对导出了 `WIDTH` 的部件有效）。
- **分组**：`home.header` 是顶部区（PWA 下载条、顶部导航栏等），`home.modules` 是内容模块。模块只能在所在分组内调整顺序。
- **优惠页模块**：`bonuses.header` 是吸顶的顶部区，包含分类标签；`bonuses.modules` 是「活动」分类的内容模块。两组的部件都可以在左侧面板勾选、预览样式，并在组内调整顺序。
- **充值页模块**：`deposit.header` 是充值顶栏，`deposit.modules` 是在线充值表单内的部件。两组由「充值页配置」面板分别管理，展开模块可在右侧预览，快捷金额支持三列和两列布局。
- **我的页面模块**：`profile.header` 是账户栏，`profile.modules` 包含 VIP 卡片、客服、设置入口和退出登录。通过「我的页面配置」管理，地址栏参数是 `profileHeader` 和 `profileModules`。VIP 卡片的普通等级和满级属于同一样式，在第三栏的「展示状态」中切换。
- **代理活动模块**：底部导航的中间按钮打开全屏 `/activity/agent`。`agentActivityModules` 配置活动组件，依次为宝箱、红包和按钮三种样式，地址栏也使用 `agentActivityModules` 保存选择。
- **抽屉内容**：`drawerModules` 是抽屉（`common/drawer`）里的内容模块，配置项写法与首页内容模块相同（可以有模块组，`id` 在抽屉中唯一，不支持 `sticky`），一般用 `drawer/` 分组的部件。由 `features/main/DrawerContent.vue` 渲染：模块之间相隔 10，内容不满一屏时最后一个模块的容器占满剩余高度（纵向 flex），是否沉到底部由部件自己决定（如社交账号栏样式 1 用 `margin-top: auto` 贴底，样式 2 紧跟上一个模块）；账户（未登录为 `null`）、游戏、奖池金额、社交账号等运行时数据由 `views/main` 提供（演示数据在 `views/main/demo.ts`），在 `DrawerContent` 中按部件补充。抽屉顶部的关闭按钮和品牌 logo 属于抽屉容器部件本身，不是内容模块。文案用 `drawer.*`。
- **模块组**：内容模块中几个总是一起出现的部件可以组成模块组 `{ id, title: { i18n }, frame, children: [...] }`，如热门游戏区（标题栏、自定义卡片、游戏列表）。组在页面中包在同一个容器里渲染（`data-module-id` 为组的 id，分类导航跳到整组），在面板中整体移动、勾选；组内的部件可以各自切换样式、勾选，但只能在组内调整顺序，不支持 `sticky`。组和部件的 `id` 共用同一个命名空间。类型 `WidgetGroup` / `LayoutItem` 和判断函数 `isWidgetGroup()` 在 `@/widgets/registry` 中。
- **模块组的外框**：整组的内外边距、背景、圆角、边框由 `frame` 指定的外框部件决定，一般用 `{ widget: 'common/module-frame', variant: N }`（1 无外框、2 卡片、3 描边、4 通栏底色、5 纹理底色），面板中组的那一行可以切换外框样式；不写 `frame` 时组内的部件直接排列。外框部件只负责外观，组内的部件通过默认插槽放进去。需要新的外观时给 `common/module-frame` 加样式，不要在 features 或配置里写边距、颜色等样式。组内的部件大多自带左右 12 的内边距，外框不要再加左右内边距，以免挤压内容。
- **文案**：`props` 中的文案写成 `{ i18n: '<语言文件 key>' }`（也可以写在数组、对象里，如快捷入口的 `entries[].label`），由 features 翻译后再传给部件；不要在配置里写死文字。顶部区用 `home.header.*`，内容模块按模块分组（如 `home.notice.*`、`home.quickEntry.*`），占位模块用 `home.modules.*`。
- **新增首页模块**：在 `home.header`、`home.modules` 或某个模块组的 `children` 中加一项即可，不需要改 features。
- **运行时状态**：配置文件只是初始值，运行时由 `src/stores/page-layout.ts` 的 `usePageLayoutStore()` 维护。左侧面板 `features/shell/PageLayoutEditor.vue` 按分组列出模块，可以切换样式、组内上移下移、勾选是否显示，修改只能通过该 store 的方法（`setItemVariant`、`setItemLayout`、`moveItem`、`setItemEnabled`，第一个参数是模块列表 `LayoutSection`：首页分组 `'header' | 'modules'`、优惠页分组 `'bonusesHeader' | 'bonusesModules'`、充值页分组 `'depositHeader' | 'depositModules'` 或抽屉内容 `'drawerModules'`）。首页只渲染 `visibleHome.header` / `visibleHome.modules`，优惠页渲染 `visibleBonuses.header` / `visibleBonuses.modules`，充值页渲染 `visibleDeposit.header` / `visibleDeposit.modules`，抽屉渲染 `visibleDrawerModules`（`enabled !== false` 的模块）。面板第一栏上面是「公共部件」（如底部导航），下面是按场景切换的页面配置（App.vue 的 `pageConfig`）：抽屉打开时是「抽屉配置」（抽屉不在公共部件中列出，见 `SCENE_SLOTS`；抽屉本身的布局、宽度作为 `inline` 直接显示在第一栏，下面是抽屉的内容模块（`drawerModules`，用法与首页模块相同），内容模块展开后才在右侧一栏配置），否则按当前路由显示对应页面的配置，首页、优惠页和充值页各自显示模块分组，其他页面显示「当前页面暂无配置」；新页面有配置时在 `pageConfig` 中按路由 name 补上。场景切换后原来展开的栏自动收起。面板中展开内容模块（含模块组、组内的模块）时，首页滚动到该模块：面板发出 `select` 事件，App.vue 写入 `src/stores/layout-focus.ts`，`views/main/tabs/home` 作为 `focus` 传给 features 滚动（与分类导航共用定位逻辑）。
- **地址栏参数**：面板的修改保存在地址栏参数里（不存 `localStorage`），刷新或分享链接后还原，只记录与配置文件不同的部分，例如 `?tabBar=2&drawer=~right*60&modules=promo.3,notice@4,games-hot(hot-providers~tile,hot-more:off)&drawerModules=jackpot@2`（公共部件的值写成 `[样式][~布局][*宽度]`；模块列表中 `.N` 样式、`~name` 布局、`@N` 位置、`:off` / `:on` 显示、括号里是组内的改动）。参数的解析和生成在 `src/stores/page-layout.ts`（store 的 `query`、`LAYOUT_QUERY_KEYS`），写回地址栏在 `src/router/index.ts`：store 是唯一来源，每次跳转和每次修改后用 `router.replace` 同步，页面里的跳转不需要自己带这些参数。参数名 `tabBar`、`drawer`、`header`、`modules`、`bonusesHeader`、`bonusesModules`、`depositHeader`、`depositModules`、`drawerModules` 留给布局使用，其他功能不要占用。
- **样式缩略图**：面板展开某一项时，每个样式选项只显示该样式的缩略图（不显示名称）。面板（`features/shell/PageLayoutPreview.vue`）只提供空的格子，并通过 `previews` 事件把需要的缩略图写进 `src/stores/layout-preview.ts`；部件由页面自己渲染进格子（`<Teleport :to="target" defer>`），用的是页面的真实数据，跟随主题、语言和登录状态。公共部件和抽屉内容模块由 `views/main` → `features/main` 渲染，首页、优惠页和充值页的缩略图由各自的 views 获取 store 的 `previewItem()` 副本后传给对应的 features 渲染。首页随样式变化的演示数据由 `previewData()` 按样式另取。当前不在对应页面时没有缩略图，格子里改为显示样式名称「样式 N」。新增部件不需要额外处理；部件的数据随样式变化时，在 `previewData()` 中补上。
- **渲染**：页面（views）把 `layout.tabBar` / `visibleHome.header` / `visibleHome.modules` 传给 features；features 用 `resolveWidget(config)` 取得组件，再用 `<component :is>` 渲染（首页见 `features/main/tabs/home/index.vue`，顶部区和吸顶模块的吸顶都写在外层容器上）。类型从 `@/widgets/registry` 和 `@/widgets/<分组>/<部件>/types` 引入。

## 屏幕自适应

设计稿宽度 390px。字体、宽高、间距随屏幕宽度等比缩放，屏幕宽 440px 后停止放大（大屏手机铺满，平板和桌面保持 440px）。

- 样式里**直接写设计稿上的 px**，构建时 `postcss-pxtorem`（配置在 `vite.config.ts`）会换算成 rem。不要手动写 rem、vw。
- `1px` 不会被换算，用于细边框。需要保持固定像素、不随屏幕缩放的值，把单位写成大写 `PX`，并在该声明上一行加 `/* prettier-ignore */`，否则 Prettier 会把它改回小写 `px`：

  ```css
  /* prettier-ignore */
  border-width: 2PX;
  ```
- 只有样式（`.vue` 的 `<style>`、`.css` 文件）会被换算；模板里的行内样式（`:style`）不会，尽量用 class 代替行内 px。
- 根字号定义在 `src/assets/base.css` 的 `html { font-size }`，不要在别处修改 `html` 的字号。

## 样式写法（Less）

`.vue` 文件的样式统一用 Less：`<style scoped lang="less">`。Vite 内置 Less 支持，不需要额外配置；Less 编译成 CSS 后再经过 `postcss-pxtorem`，上文的 px 换算规则照常生效（大写 `PX` 参与 Less 运算也会原样保留）。

- **范围**：views、features、widgets、components 和 `App.vue` 里的 `<style>` 都用 Less。`src/styles/`（主题与设计变量）和 `src/assets/`（全局基础样式）下的文件保持 `.css`。
- **旧文件**：现有用普通 CSS 写的 `.vue` 不需要专门迁移，改到它的样式时把 `<style scoped>` 改成 `<style scoped lang="less">` 即可（普通 CSS 也是合法的 Less）。
- **颜色、字号、字重、圆角仍然只用 `--ep-` CSS 变量**（见「主题与设计变量」）。Less 变量在编译时就固定了，不能随主题切换，**不要用 Less 变量定义这些值**，也不要用 Less 变量给 `--ep-` 变量起别名。
- **不要用 Less 的颜色函数**（`darken()`、`lighten()`、`fade()`、`mix()` 等）：它们只能处理写死的颜色值，处理不了 `var()`，而且等于新增了 Figma 中没有的颜色。需要透明度、遮罩时用 `tokens.css` 中的黑白透明度色。
- **Less 变量和混入**只用于与主题无关的编译期值，例如一组重复的布局声明、文字截断的混入；定义在使用它的文件里。暂时不建全局 Less 文件，也不通过 `css.preprocessorOptions.less.additionalData` 自动注入；确实需要跨文件共享时，先在本文件里补上约定。
- **嵌套**：用嵌套和 `&` 表达层级与状态（`&:hover`、`&.is-active`），嵌套不超过 3 层。scoped 样式中修改子组件用 `:deep(.xxx)`。
- **除法**：Less 4 默认只计算括号里的除法，写成 `(12px / 2)`；`font: 12px/1.5` 这类简写会原样输出。`calc()` 里的表达式不会被 Less 计算，直接交给浏览器。

## 主题与设计变量

所有颜色、字号、字重、圆角都来自 CSS 变量（前缀 `--ep-`），定义在 `src/styles/`：

| 文件 | 内容 |
| --- | --- |
| `src/styles/tokens.css` | 与主题无关（Figma 的 global 集合）：`--ep-values-*`、字号、字重、圆角、字体、黑白透明度色 |
| `src/styles/themes/<主题名>.css` | 某个主题的色板、语义变量和按钮变量，选择器为 `[data-theme='<主题名>']` |
| `src/styles/index.css` | 引入以上文件 |
| `src/stores/theme.ts` | 主题列表 `THEMES`、各主题的明暗 `THEME_SCHEMES` 与当前主题 store `useThemeStore()` |

**颜色变量只定义 Figma 设计稿中有的**（各主题设计稿的变量集合 `Theme` / `Tokens` / `global`，以及填充样式 `Dynamic-*`），名称与 Figma 一一对应，不要新增 Figma 中没有的颜色变量（包括某个部件专用的颜色变量）。

变量分三层，业务代码只能用后两层（外加黑白透明度色）：

1. **色板（基础值）**：`--ep-primary-primary-500`、`--ep-neutral-gray-gray-l03`、`--ep-values-16` 等，只在变量文件内部被引用。
2. **语义变量**：`--ep-color-text-*`、`--ep-color-background-*`、`--ep-color-border-*`、`--ep-color-icon-*`、`--ep-font-size-*`、`--ep-font-weight-*`、`--ep-border-radius-*`，以及对应 Figma 填充样式的渐变 `--ep-dynamic-*`。
3. **组件变量**：只有 Figma 中的按钮变量 `--ep-color-btn-level-*`，只在按钮中使用。

编写要求：

- 组件、features、widgets 和外壳面板中**不要直接写颜色值**（`#xxx`、`rgb()`、`hsl()` 等），也不要引用主题色板变量；按用途选最接近的语义变量。
- 阴影、遮罩、高光等与主题无关的颜色，直接用 `tokens.css` 中的黑白透明度色 `--ep-neutral-black-black-*`、`--ep-neutral-white-white-*`、`--ep-neutral-transparent`（Figma global 集合中的变量）。
- 找不到合适的变量时先和设计确认，在 Figma 中补上变量后再同步到代码，不要自行在主题文件里新增。
- 字号、字重、圆角优先用对应的语义变量，不要随手写数值。
- 变量名一律小写、用 `-` 连接。
- 新增主题：复制默认主题 `src/styles/themes/olive-green.css`，改名并把选择器改为 `[data-theme='<主题名>']`，在 `src/styles/index.css` 中引入，在 `src/stores/theme.ts` 的 `THEMES` 中登记，并在 `THEME_SCHEMES` 中标明暗色（`dark`）还是亮色（`light`），右侧面板按它分组显示。新主题必须定义默认主题里的全部变量。
- 切换主题通过 `useThemeStore().setTheme()`，只能在 views（或 App.vue）中调用。

### 主题作用范围

`App.vue` 把当前主题绑定在 `<html>` 的 `data-theme` 上，整个页面都跟随主题：`.page` 内容区，以及 `body` 和两侧 `aside`（"应用外壳"，放主题、布局等控制面板）。

- `.page` 内的代码（views、features、widgets、components）和两侧控制面板（`features/shell`）都直接用 `--ep-` 语义变量。
- 外壳的约定：底色 `surface-lowered`（`body`）、面板卡片 `surface-raised-l1`、边框 `border-default`、文字 `text-default` / `text-weak`。
- 外壳的选中态统一用语义变量 `--ep-color-border-selected`（描边、单选框和复选框的 `accent-color`、开关打开时的轨道）和 `--ep-color-text-selected`（文字、展开的箭头）：
  - 选项（左侧样式 / 布局选项、右侧语言 / 主题选项）：描边 `border-selected`，文字 `text-selected`；左侧样式 / 布局选项描边外再加一圈同色 `box-shadow`；
  - 展开的行（左侧列表）：描边 `border-selected`，行尾箭头 `text-selected`；
  - 开关：轨道关闭时 `--ep-color-border-default`、打开时 `--ep-color-border-selected`，圆点 `--ep-neutral-white-white-100`。
  - 新增外壳控件的选中、激活状态也按以上方式处理；新主题的 `border-selected` 要能与白色圆点区分开。
- 外壳底色用 `surface-lowered`、内容区用 `body-default`，两者形成区分；不要让 `.page` 和外壳用同一个底色变量。
- 主题变量在整个文档内都能取到，`<Teleport>` 到 `body` 的弹窗不需要另外绑定 `data-theme`。

## 多语言

使用 `vue-i18n`（Composition API，`legacy: false`）。

| 文件 | 内容 |
| --- | --- |
| `src/i18n/locales/zh-CN.ts` | 简体中文文案。默认语言、回退语言，它的结构即全部语言的类型 `MessageSchema` |
| `src/i18n/locales/<语言>.ts` | 其他语言文案，类型标注为 `MessageSchema`，缺少或多出 key 时 type-check 报错 |
| `src/i18n/index.ts` | i18n 实例、语言列表 `LOCALES`、按需加载 `applyLocale()`、初始语言检测 |
| `src/stores/locale.ts` | 当前语言 store `useLocaleStore()`，切换语言用 `setLocale()` |

各层职责：

- **views / features**：用 `const { t } = useI18n()` 取文案。features 只能从 `vue-i18n` 引入 `useI18n`。
- **widgets / components**：不感知语言，不引入 `vue-i18n`；文案由上层翻译好后通过 props 或插槽传入（例如底部导航 `common/tab-bar` 的 `label`）。
- **切换语言**：只能在 views（或 App.vue）中调用 `useLocaleStore().setLocale()`，不要直接修改 `locale.value`。
- 已关闭全局注入（`globalInjection: false`），模板里不能用 `$t`，统一用 `useI18n()` 返回的 `t`。

编写要求：

- 界面上的文字一律写进语言文件，不要在模板或脚本里写死中文或英文。
- 新增文案：先加在 `zh-CN.ts`，再在其他所有语言文件中补齐。key 用小驼峰，按页面或业务模块分组，如 `nav.home`、`common.placeholderHint`；需要与代码里的标识对应时可用 `-`，如 `theme.names.olive-green`。
- `t()` 能自动补全 key，但**不会**在 type-check 时拦截写错的 key；写错时开发环境控制台会提示 `Not found 'xxx' key`，页面上原样显示 key。
- 变量用插值，不要拼接字符串：`'共 {count} 件'` + `t('cart.total', { count })`。复数用 `|` 分隔：`'no items | one item | {n} items'` + `t('cart.items', n)`。
- 文案中的 `{`、`}`、`@`、`$`、`|` 是语法字符，作为普通文字时写成 `{'@'}` 这样的字面量。
- 译文长度差异大（英文通常比中文长），布局要允许换行或截断，不要按中文字数写死宽度。
- 日期、数字、货币用 `Intl` 或 vue-i18n 的 `d()` / `n()` 按当前语言格式化，不要手动拼接。
- 新增语言：复制 `src/i18n/locales/en-US.ts` 改名并翻译，在 `src/i18n/index.ts` 的 `LOCALES` 和 `loaders` 中各登记一行；`label` 用该语言自身书写（如 `日本語`）。非默认语言会被打包成单独的文件，首次切换到它时才下载。
- 初始语言依次取：用户上次选择的语言（`localStorage`）→ 浏览器语言（按完整标签，再按语种匹配）→ `zh-CN`。

## 规则检查

分层规则由 `eslint.config.ts` 中的 `app/layer-*`（含多语言的引入限制）和 `app/i18n-no-global` 配置强制执行，违反时 `npm run lint` 会报错。改完代码后运行：

```bash
npm run lint
npm run type-check
```

不要修改或关闭这些 lint 规则来让代码通过；应调整代码所在的层。
