/**
 * 营销图各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。
 *
 * 每个样式有固定的格子数，按顺序取 items 的前几张，多余的不显示：
 * 样式 1 平铺 2×2（4 张）、样式 2 平铺 1×2（2 张）、样式 3 平铺 1×3（3 张）、
 * 样式 4 上下 2+1（3 张，第 3 张占满一行）、样式 5 左右 2+1（3 张，第 3 张在右侧占两行）。
 * 各格子比例不同，图片按格子尺寸裁切显示，运营上传时应按所选样式的格子尺寸出图。
 */

export interface PromoItem {
  /** 在模块中唯一，点击时随 select 事件抛出 */
  id: string
  image: string
  /** 图片的替代文字 */
  alt: string
}

export interface PromoGridProps {
  items: readonly PromoItem[]
}

export type PromoGridEmits = {
  /** 点击某一张 */
  select: [id: string]
}
