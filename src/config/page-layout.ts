import type { WidgetConfig, WidgetInstance } from '@/widgets/registry'

/**
 * 页面布局配置：页面由哪些组合部件组成、用哪个样式、按什么顺序排列。
 * 这里是初始值，运行时由 src/stores/page-layout.ts 维护，左侧「页面布局」面板可以切换样式、调整顺序、勾选是否显示。
 *
 * - widget：部件名，即 src/widgets/<部件>/ 目录名
 * - variant：样式编号，即部件目录中的 <编号>.vue
 * - enabled：是否显示，默认 true；写 false 时该模块保留在面板列表中但不渲染
 * - props：传给部件的参数；文案写成 { i18n: '<语言文件 key>' }，由 features 翻译
 */
export interface PageLayoutConfig {
  /** 所有底部导航子页共用、位置固定的部件；props 由页面框架（features/main）提供 */
  layout: {
    tabBar: WidgetConfig
  }
  /** 首页从上到下依次渲染的模块；同一部件可以出现多次，id 不能重复 */
  home: WidgetInstance[]
}

export const PAGE_LAYOUT: PageLayoutConfig = {
  layout: {
    tabBar: { widget: 'tab-bar', variant: 1 },
  },
  home: [
    {
      id: 'promo',
      widget: 'module-placeholder',
      variant: 2,
      props: { title: { i18n: 'home.modules.promo' }, height: 180 },
    },
    {
      id: 'notice',
      widget: 'module-placeholder',
      variant: 1,
      props: { title: { i18n: 'home.modules.notice' }, height: 40 },
    },
    {
      id: 'quick-actions',
      widget: 'module-placeholder',
      variant: 1,
      props: { title: { i18n: 'home.modules.quickActions' }, height: 80 },
    },
    {
      id: 'jackpot',
      widget: 'module-placeholder',
      variant: 2,
      props: { title: { i18n: 'home.modules.jackpot' }, height: 100 },
    },
    {
      id: 'category-nav',
      widget: 'module-placeholder',
      variant: 1,
      props: { title: { i18n: 'home.modules.categoryNav' }, height: 48 },
    },
    {
      id: 'games-hot',
      widget: 'module-placeholder',
      variant: 2,
      props: { title: { i18n: 'home.modules.gamesHot' }, height: 220 },
    },
    {
      id: 'games-pg',
      widget: 'module-placeholder',
      variant: 2,
      props: { title: { i18n: 'home.modules.gamesPg' }, height: 220 },
    },
    {
      id: 'games-tada',
      widget: 'module-placeholder',
      variant: 2,
      props: { title: { i18n: 'home.modules.gamesTada' }, height: 220 },
    },
    {
      id: 'ranking',
      widget: 'module-placeholder',
      variant: 1,
      props: { title: { i18n: 'home.modules.ranking' }, height: 200 },
    },
    {
      id: 'footer',
      widget: 'module-placeholder',
      variant: 1,
      props: { title: { i18n: 'home.modules.footer' }, height: 240 },
    },
  ],
}
