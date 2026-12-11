/** 主轮播各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface BannerSlide {
  /** 在轮播中唯一，点击时随 select 事件抛出 */
  id: string
  /** 图片地址，铺满轮播区域、居中裁切。各样式比例不同（样式 1 为 366 × 130，样式 2 为 390 × 170），图片应按所用样式的比例制作 */
  image: string
  /** 图片的替代文字 */
  alt: string
}

export interface BannerCarouselProps {
  slides: readonly BannerSlide[]
  /** 自动播放间隔（毫秒），默认 4000；0 表示不自动播放 */
  interval?: number
}

export type BannerCarouselEmits = {
  /** 点击某一张 */
  select: [id: string]
}
