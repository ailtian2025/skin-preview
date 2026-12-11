/** 分类导航各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface CategoryNavItem {
  /** 分类标识，点击时随 select 事件发出 */
  key: string
  /** 分类名称，已翻译（厂商名等专有名词原样显示） */
  label: string
  /** 图标地址 */
  icon: string
  /** 直角卡片的背景图地址（样式 2 横条式的 tile 使用，含渐变和插画）；不传时用表面色底，图标放在右侧 */
  image?: string
  /** 直角卡片左侧的标志地址（样式 2 横条式的 tile 使用）；不传时在标志的位置显示名称 */
  logo?: string
}

export interface CategoryNavProps {
  /** 分类列表；超出宽度时可以左右滑动 */
  items: readonly CategoryNavItem[]
  /** 卡片形状（只有样式 2 横条式使用）：tab 为斜切标签（游戏分类），tile 为直角卡片（厂商分类，默认） */
  layout?: 'tab' | 'tile'
}

export type CategoryNavEmits = {
  /** 点击分类，参数为分类的 key */
  select: [key: string]
}
