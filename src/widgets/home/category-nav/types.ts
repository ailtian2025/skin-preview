/** 分类导航各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface CategoryNavItem {
  /** 分类标识，点击时随 select 事件发出 */
  key: string
  /** 分类名称，已翻译（厂商名等专有名词原样显示） */
  label: string
  /** 图标地址 */
  icon: string
}

export interface CategoryNavProps {
  /** 分类列表；超出宽度时可以左右滑动 */
  items: readonly CategoryNavItem[]
}

export type CategoryNavEmits = {
  /** 点击分类，参数为分类的 key */
  select: [key: string]
}
