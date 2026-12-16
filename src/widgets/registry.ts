import { defineAsyncComponent, type Component } from 'vue'

/**
 * 组合部件注册表：按目录约定自动收集，不需要手动登记。
 *
 *   src/widgets/<分组>/<部件>/<样式编号>.vue
 *   例：src/widgets/home/top-nav/1.vue → 部件 "home/top-nav" 的样式 1
 *
 * 部件按使用范围分组：home/ 是首页专用的部件，common/ 是多个页面共用的部件。
 * 部件名带分组前缀（"<分组>/<部件>"），不同分组下可以有同名部件。
 * 只收集部件目录第一层、以编号命名的 .vue 文件；样式内部用到的子组件放在部件目录的子目录中（如 parts/）。
 * 同一部件的所有样式接收相同的 props、发出相同的事件（定义在该目录的 types.ts 中），可以直接互换。
 * 每个样式单独打包，第一次渲染到它时才加载。
 *
 * 部件可以有多种布局（如热门厂商的「滑动 / 平铺」）：在 types.ts 中导出 LAYOUTS（布局名数组，第一项是默认布局），
 * 部件的每个样式都要支持全部布局，通过 layout prop 接收。配置项的 layout 原样传给部件，左侧布局面板可以切换。
 */

/** 部件 + 样式：决定渲染哪个组件。 */
export interface WidgetConfig {
  /** 部件名：分组/部件目录名，即 src/widgets/<分组>/<部件>/，例如 'home/top-nav' */
  widget: string
  /** 样式编号，即部件目录中的 <编号>.vue */
  variant: number
}

/**
 * 配置里的文案：写语言文件中的 key，由 features 翻译后再传给部件（部件不感知语言）。
 * 例：{ title: { i18n: 'home.modules.hotGames' } }
 */
export interface I18nText {
  i18n: string
}

/** 页面中的一个部件实例：同一部件可以出现多次，各自带不同的参数。 */
export interface WidgetInstance extends WidgetConfig {
  /** 在页面中唯一，用作渲染的 key */
  id: string
  /** 是否在页面中显示，默认 true；不显示时保留在列表中，可以在左侧面板重新勾选 */
  enabled?: boolean
  /** 吸顶，默认 false：滚动到吸顶区下方后停住（只对首页内容模块有效，如分类导航） */
  sticky?: boolean
  /**
   * 运行时数据的来源 key（如游戏分类 'hot'），不传给部件：features 按它从页面提供的数据中取对应的一份，
   * 用来让同一部件的多个实例（如热门、PG 两个游戏列表）各自显示自己的数据
   */
  source?: string
  /**
   * 布局：部件在 types.ts 中导出 LAYOUTS 时可选，作为 layout prop 传给部件；不写时由部件使用默认布局（LAYOUTS 的第一项）
   */
  layout?: string
  /** 展示状态，由部件 types.ts 的 STATES 声明，第一项为默认状态 */
  state?: string
  /** 传给部件组件的 props；文案写成 I18nText */
  props?: Readonly<Record<string, unknown>>
}

/**
 * 模块组：几个部件实例组成一个整体（如热门游戏区的标题栏、自定义卡片、游戏列表），
 * 在页面中包在同一个容器里渲染，在左侧面板中整体移动、显示或隐藏；组内的部件仍可各自切换样式、调整顺序、勾选是否显示。
 */
export interface WidgetGroup {
  /** 在页面中唯一，与部件实例的 id 共用同一个命名空间 */
  id: string
  /** 组名，只在左侧面板中显示 */
  title: I18nText
  /**
   * 组的外框：决定整组的内外边距、背景、圆角、边框，一般用 common/module-frame；
   * 不写时组内的部件直接排列，没有外框。外框的样式可以在左侧面板中切换
   */
  frame?: WidgetConfig
  /** 是否在页面中显示，默认 true */
  enabled?: boolean
  /** 组内的部件，按数组顺序从上到下渲染；组内的部件不支持 sticky */
  children: WidgetInstance[]
}

/** 页面中的一项：单个部件实例，或一个模块组 */
export type LayoutItem = WidgetInstance | WidgetGroup

export function isWidgetGroup(item: LayoutItem): item is WidgetGroup {
  return 'children' in item
}

export function isI18nText(value: unknown): value is I18nText {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as Partial<I18nText>).i18n === 'string'
  )
}

const loaders = import.meta.glob<{ default: Component }>('./*/*/*.vue')

/** 部件名 → 样式编号 → 组件 */
const registry = new Map<string, Map<number, Component>>()

for (const [file, loader] of Object.entries(loaders)) {
  // 不符合命名约定的文件不注册（lint 规则 app/widget-structure 会报错）
  const match = /^\.\/([a-z0-9-]+\/[a-z0-9-]+)\/([1-9]\d*)\.vue$/.exec(file)
  if (!match) continue
  const [, widget = '', variant = ''] = match
  if (!registry.has(widget)) registry.set(widget, new Map())
  registry.get(widget)?.set(Number(variant), defineAsyncComponent(loader))
}

/**
 * 部件的宽度选项（部件 types.ts 导出的 WIDTH）：按容器宽度的百分比，在 min ~ max 之间每 step 一档，默认 default。
 * 目前只对公共部件（PAGE_LAYOUT.layout）有效，如抽屉。
 */
export interface WidthRange {
  min: number
  max: number
  step: number
  default: number
}

/** 部件名 → 布局名（来自部件 types.ts 导出的 LAYOUTS；没有导出的部件只有一种布局，不在这里） */
const layouts = new Map<string, readonly string[]>()
/** 部件名 → 可配置的展示状态（来自部件 types.ts 的 STATES） */
const states = new Map<string, readonly string[]>()
/** 部件名 → 宽度选项（来自部件 types.ts 导出的 WIDTH；没有导出的部件不能调宽度，不在这里） */
const widths = new Map<string, WidthRange>()

function isWidthRange(value: unknown): value is WidthRange {
  if (typeof value !== 'object' || value === null) return false
  const { min, max, step, default: initial } = value as Partial<WidthRange>
  return [min, max, step, initial].every((item) => typeof item === 'number') && step! > 0
}

// 取整个模块再读可选的 LAYOUTS、STATES、WIDTH，避免缺少具名导出时加载失败
for (const [file, types] of Object.entries(
  import.meta.glob<{ LAYOUTS?: readonly string[]; STATES?: readonly string[]; WIDTH?: unknown }>(
    './*/*/types.ts',
    {
      eager: true,
    },
  ),
)) {
  const match = /^\.\/([a-z0-9-]+\/[a-z0-9-]+)\/types\.ts$/.exec(file)
  if (!match?.[1]) continue
  if (types.LAYOUTS?.length) layouts.set(match[1], types.LAYOUTS)
  if (types.STATES?.length) states.set(match[1], types.STATES)
  if (isWidthRange(types.WIDTH)) widths.set(match[1], types.WIDTH)
}

/**
 * 全部组合部件及其样式编号、布局、宽度选项：部件按名称排序，样式按编号排序，布局按 LAYOUTS 的顺序（只有一种布局时为空），
 * 不能调宽度的部件没有 width。
 */
export const WIDGETS: ReadonlyArray<{
  name: string
  variants: readonly number[]
  layouts: readonly string[]
  states: readonly string[]
  width?: WidthRange
}> = [...registry.keys()].sort().map((name) => ({
  name,
  variants: [...(registry.get(name)?.keys() ?? [])].sort((a, b) => a - b),
  layouts: layouts.get(name) ?? [],
  states: states.get(name) ?? [],
  width: widths.get(name),
}))

/** 部件是否有这个样式。 */
export function hasVariant(widget: string, variant: number) {
  return registry.get(widget)?.has(variant) ?? false
}

/** 部件是否有这个布局。 */
export function hasLayout(widget: string, layout: string) {
  return layouts.get(widget)?.includes(layout) ?? false
}

/** 部件实例当前的布局：配置里没写时为默认布局（LAYOUTS 的第一项）；部件只有一种布局时为 undefined */
export function layoutOf({ widget, layout }: Pick<WidgetInstance, 'widget' | 'layout'>) {
  const list = layouts.get(widget)
  return list && (layout && list.includes(layout) ? layout : list[0])
}

export function hasState(widget: string, state: string) {
  return states.get(widget)?.includes(state) ?? false
}

export function stateOf({ widget, state }: Pick<WidgetInstance, 'widget' | 'state'>) {
  const options = states.get(widget)
  return options && (state && options.includes(state) ? state : options[0])
}

/** 部件能否用这个宽度：在 WIDTH 的范围内，并且落在某一档上 */
export function hasWidth(widget: string, width: number) {
  const range = widths.get(widget)
  return (
    !!range && width >= range.min && width <= range.max && (width - range.min) % range.step === 0
  )
}

/** 部件当前的宽度（百分比）：配置里没写或不合法时为默认宽度；部件不能调宽度时为 undefined */
export function widthOf({ widget, width }: { widget: string; width?: number }) {
  const range = widths.get(widget)
  return range && (width !== undefined && hasWidth(widget, width) ? width : range.default)
}

/** 取得部件指定样式的组件；样式不存在时退回该部件编号最小的样式。 */
export function resolveWidget({ widget, variant }: WidgetConfig): Component {
  const variants = registry.get(widget)
  if (!variants) throw new Error(`组合部件 "${widget}" 不存在，请检查 src/widgets/${widget}/ 目录`)
  return (variants.get(variant) ?? variants.get(Math.min(...variants.keys()))) as Component
}
