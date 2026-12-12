/** 热门厂商卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

/**
 * 每个样式都支持的布局，第一项是默认布局；左侧布局面板按它列出布局选项，配置项的 layout 原样传给部件。
 * - scroll：滑动，一行卡片，超出宽度时左右滑动
 * - tile：平铺，一行两张卡片平分宽度，只显示列表的前两个
 */
export const LAYOUTS = ['scroll', 'tile'] as const

export type ProviderCardsLayout = (typeof LAYOUTS)[number]

export interface ProviderCard {
  /** 厂商标识，点击时随 select 事件发出 */
  key: string
  /** 厂商名称（专有名词，原样显示） */
  name: string
  /** 滑动布局的卡片背景图地址（竖图，含底部渐变） */
  image: string
  /** 平铺布局的卡片背景图地址（横图，含底色、左侧插画和底部渐变）；不传时用 image 铺满 */
  tileImage?: string
  /** 样式 2 的封面插画（横图，不含渐变和标志），滑动、平铺共用；不传时用 image */
  cover?: string
  /** 厂商标志地址 */
  logo: string
  /** 白色单色标志，样式 2 显示在封面底部居中；不传时用 logo */
  monoLogo?: string
  /** 数量（如游戏数），已格式化；不传不显示 */
  count?: string
}

export interface ProviderCardsProps {
  /** 厂商列表；平铺布局只显示前两个 */
  items: readonly ProviderCard[]
  /** 布局，默认 scroll，见 LAYOUTS */
  layout?: ProviderCardsLayout
}

export type ProviderCardsEmits = {
  /** 点击厂商卡片，参数为厂商的 key */
  select: [key: string]
}
