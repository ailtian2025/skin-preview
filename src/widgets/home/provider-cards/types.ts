/** 厂商卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface ProviderCard {
  /** 厂商标识，点击时随 select 事件发出 */
  key: string
  /** 厂商名称（专有名词，原样显示） */
  name: string
  /** 卡片背景图地址（含底部渐变） */
  image: string
  /** 左上角厂商标志地址 */
  logo: string
  /** 右上角的数量（如游戏数），已格式化；不传不显示 */
  count?: string
}

export interface ProviderCardsProps {
  /** 厂商列表；超出宽度时可以左右滑动 */
  items: readonly ProviderCard[]
}

export type ProviderCardsEmits = {
  /** 点击厂商卡片，参数为厂商的 key */
  select: [key: string]
}
