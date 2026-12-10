/** 自定义卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface CustomCardsPrimary {
  /** 卡片标识，点击时随 select 事件发出 */
  key: string
  /** 名称标签，已翻译 */
  label: string
  /** 名称下方的金额（如奖金），已格式化；不传不显示 */
  amount?: string
  /** 插图地址 */
  image: string
}

export interface CustomCardsItem {
  /** 卡片标识，点击时随 select 事件发出 */
  key: string
  /** 名称，已翻译 */
  label: string
  /** 图标地址 */
  icon: string
}

export interface CustomCardsProps {
  /** 主卡片（大卡） */
  primary: CustomCardsPrimary
  /** 小卡片，按顺序排列；各样式显示的数量不同，多出的不显示 */
  items: readonly CustomCardsItem[]
}

export type CustomCardsEmits = {
  /** 点击卡片，参数为卡片的 key */
  select: [key: string]
}
