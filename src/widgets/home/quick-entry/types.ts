/** 快捷入口各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface QuickEntry {
  /** 入口标识，点击时随 select 事件发出 */
  key: string
  /** 入口名称，已翻译 */
  label: string
  /** 名称前的小图标地址 */
  icon: string
  /** 入口插图地址；各样式按格子位置决定插图的摆放 */
  image: string
  /** 方形小插图地址（样式 2 在格子右下角按 42 × 42 显示）；不传时用 image */
  thumb?: string
}

export interface QuickEntryProps {
  /** 入口列表，按顺序填进所选样式的格子；多出的不显示 */
  entries: readonly QuickEntry[]
}

export type QuickEntryEmits = {
  /** 点击入口，参数为入口的 key */
  select: [key: string]
}
