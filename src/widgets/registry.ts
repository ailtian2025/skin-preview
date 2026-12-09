import { defineAsyncComponent, type Component } from 'vue'

/**
 * 组合部件注册表：按目录约定自动收集，不需要手动登记。
 *
 *   src/widgets/<部件>/<样式编号>.vue
 *   例：src/widgets/tab-bar/1.vue → 部件 "tab-bar" 的样式 1
 *
 * 只收集部件目录第一层、以编号命名的 .vue 文件；样式内部用到的子组件放在部件目录的子目录中（如 parts/）。
 * 同一部件的所有样式接收相同的 props、发出相同的事件（定义在该目录的 types.ts 中），可以直接互换。
 * 每个样式单独打包，第一次渲染到它时才加载。
 */

/** 部件 + 样式：决定渲染哪个组件。 */
export interface WidgetConfig {
  /** 部件名，即 src/widgets/ 下的目录名 */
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
  /** 传给部件组件的 props；文案写成 I18nText */
  props?: Readonly<Record<string, unknown>>
}

export function isI18nText(value: unknown): value is I18nText {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as Partial<I18nText>).i18n === 'string'
  )
}

const loaders = import.meta.glob<{ default: Component }>('./*/*.vue')

/** 部件名 → 样式编号 → 组件 */
const registry = new Map<string, Map<number, Component>>()

for (const [file, loader] of Object.entries(loaders)) {
  // 不符合命名约定的文件不注册（lint 规则 app/widget-structure 会报错）
  const match = /^\.\/([a-z0-9-]+)\/([1-9]\d*)\.vue$/.exec(file)
  if (!match) continue
  const [, widget = '', variant = ''] = match
  if (!registry.has(widget)) registry.set(widget, new Map())
  registry.get(widget)?.set(Number(variant), defineAsyncComponent(loader))
}

/** 全部组合部件及其样式编号：部件按名称排序，样式按编号排序。 */
export const WIDGETS: ReadonlyArray<{ name: string; variants: readonly number[] }> = [
  ...registry.keys(),
]
  .sort()
  .map((name) => ({
    name,
    variants: [...(registry.get(name)?.keys() ?? [])].sort((a, b) => a - b),
  }))

/** 部件是否有这个样式。 */
export function hasVariant(widget: string, variant: number) {
  return registry.get(widget)?.has(variant) ?? false
}

/** 取得部件指定样式的组件；样式不存在时退回该部件编号最小的样式。 */
export function resolveWidget({ widget, variant }: WidgetConfig): Component {
  const variants = registry.get(widget)
  if (!variants) throw new Error(`组合部件 "${widget}" 不存在，请检查 src/widgets/${widget}/ 目录`)
  return (variants.get(variant) ?? variants.get(Math.min(...variants.keys()))) as Component
}
