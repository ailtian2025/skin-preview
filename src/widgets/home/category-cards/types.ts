/**
 * 分类卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。
 * 卡片可以是游戏分类（老虎机、捕鱼等），也可以是厂商分类（PG、TaDa 等）。
 */

export interface CategoryCard {
  /** 分类标识，点击时随 select 事件发出 */
  key: string
  /** 分类名称，已翻译（厂商名等专有名词原样显示） */
  label: string
  /** 插图地址（斜切标签的右侧；直角卡片没有背景图时放在右侧） */
  icon: string
  /** 直角卡片的背景图地址（含渐变和插画）；不传时用表面色底 */
  image?: string
  /** 直角卡片左侧的标志地址；不传时在同一位置显示名称 */
  logo?: string
}

export interface CategoryCardsProps {
  /** 分类列表；超出宽度时可以左右滑动 */
  items: readonly CategoryCard[]
  /** 卡片形状：tab 为斜切标签（默认，游戏分类），tile 为直角卡片（厂商分类） */
  layout?: 'tab' | 'tile'
  /** 标题栏图标：gamepad 为手柄（默认），joystick 为摇杆 */
  icon?: 'gamepad' | 'joystick'
  /** 标题栏的标题；不传不显示标题文字 */
  title?: string
  /** 「上一页」按钮的无障碍名称 */
  prevLabel?: string
  /** 「下一页」按钮的无障碍名称 */
  nextLabel?: string
}

export type CategoryCardsEmits = {
  /** 点击卡片，参数为分类的 key */
  select: [key: string]
}
