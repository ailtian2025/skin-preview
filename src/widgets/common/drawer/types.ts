/**
 * 抽屉各样式共用的 props / 事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。
 *
 * 抽屉铺满它所在的容器（根元素绝对定位、四边贴住容器），由使用方提供一个定位容器
 * （页面上是固定在 .page 这一列上的容器，缩略图中是面板的格子）。内容通过默认插槽传入。
 * 是否打开由上层决定：点遮罩、关闭按钮或按 Esc 只发出 close。
 */

/** 布局：从左侧还是右侧弹出，第一项是默认布局 */
export const LAYOUTS = ['left', 'right'] as const
export type DrawerLayout = (typeof LAYOUTS)[number]

/** 宽度选项：抽屉面板占容器宽度的百分比，10% ~ 100%，每 10% 一档，默认 100% */
export const WIDTH = { min: 10, max: 100, step: 10, default: 100 }

export interface DrawerProps {
  /** 是否打开 */
  open: boolean
  /** 抽屉的标题，作为对话框的无障碍名称（样式 1 不显示） */
  title: string
  /** 关闭按钮的无障碍名称 */
  closeLabel: string
  /** 品牌图形（透明底图片地址），与品牌名一起显示在抽屉顶部；不传不显示品牌 */
  brandMark?: string
  /** 品牌名，logo 第一行 */
  brandName?: string
  /** 品牌副标题，logo 第二行 */
  brandTagline?: string
  /** 从哪一侧弹出，默认 left */
  layout?: DrawerLayout
  /** 面板宽度，容器宽度的百分比，默认 100 */
  width?: number
}

export type DrawerEmits = {
  /** 点遮罩、关闭按钮或按 Esc */
  close: []
}
