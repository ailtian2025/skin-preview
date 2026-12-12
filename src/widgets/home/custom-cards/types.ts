/** 自定义卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

/**
 * 每个样式都支持的布局，第一项是默认布局；左侧布局面板按它列出布局选项，配置项的 layout 原样传给部件。
 * 布局名与设计稿「_自定义卡片」的变体名一致：
 * - 1-3：左侧大卡，右侧竖排 3 张小卡（items 的前 3 个）
 * - 1-4：顶部横幅大卡，下方 2 × 2 共 4 张小卡（items 的前 4 个）
 * - 2-3：上排大卡和中卡并排，下排 3 张小卡；items 的前 3 个是小卡，第 4 个显示为中卡
 */
export const LAYOUTS = ['1-3', '1-4', '2-3'] as const

export type CustomCardsLayout = (typeof LAYOUTS)[number]

export interface CustomCardsPrimary {
  /** 卡片标识，点击时随 select 事件发出 */
  key: string
  /** 名称标签，已翻译 */
  label: string
  /** 名称下方的金额（如奖金），已格式化；不传不显示（2-3 布局的大卡较矮，不显示金额） */
  amount?: string
  /** 插图地址 */
  image: string
  /** 样式 2 的插图（透明底）；不传时用 image */
  art?: string
  /** 样式 2 的背景图，显示时做模糊处理；不传时只显示表面底色 */
  backdrop?: string
}

export interface CustomCardsItem {
  /** 卡片标识，点击时随 select 事件发出 */
  key: string
  /** 名称，已翻译 */
  label: string
  /** 图标地址（方形） */
  icon: string
  /** 显示为中卡时右侧的插图地址（2-3 布局的第 4 个）；不传时用 icon */
  image?: string
  /** 样式 2 的插图（透明底）；不传时中卡用 image、小卡用 icon */
  art?: string
  /** 样式 2 的背景图，显示时做模糊处理；不传时只显示表面底色 */
  backdrop?: string
}

export interface CustomCardsProps {
  /** 主卡片（大卡） */
  primary: CustomCardsPrimary
  /** 小卡片，按顺序排列；各布局显示的数量不同（见 LAYOUTS），多出的不显示 */
  items: readonly CustomCardsItem[]
  /** 布局，默认 1-3，见 LAYOUTS */
  layout?: CustomCardsLayout
}

export type CustomCardsEmits = {
  /** 点击卡片，参数为卡片的 key */
  select: [key: string]
}
