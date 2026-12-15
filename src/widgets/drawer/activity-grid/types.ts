/** 抽屉活动入口各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface DrawerActivityEntry {
  /** 唯一标识，点击时随 select 事件发出 */
  key: string
  /** 名称，已翻译 */
  label: string
  /** 图标地址 */
  icon: string
}

export interface DrawerActivityGridProps {
  /** 入口，按顺序从左到右、从上到下排列 */
  entries: readonly DrawerActivityEntry[]
}

export type DrawerActivityGridEmits = {
  /** 点击了某个入口，参数为它的 key */
  select: [key: string]
}
