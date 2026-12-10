/** 游戏列表「加载更多」各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface GameGridMoreProps {
  /** 已加载的数量 */
  loaded: number
  /** 总数；已全部加载时不显示「加载更多」按钮 */
  total: number
  /** 「加载更多」按钮的文字，已翻译 */
  label: string
}

export type GameGridMoreEmits = {
  /** 点击「加载更多」 */
  'load-more': []
}
