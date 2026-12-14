/** 游戏列表各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface GameCover {
  /** 游戏标识，点击时随 select 事件发出 */
  id: string
  /** 游戏名称，用作封面的替代文字 */
  name: string
  /** 封面图地址 */
  image: string
}

/** 加载进度和「加载更多」按钮是单独的部件 home/game-grid-more，放在游戏列表下方 */
export interface GameGridProps {
  /** 已加载的游戏 */
  games: readonly GameCover[]
  /**
   * 是否在列表首格显示奖池大图（占 2 × 2 格，如热门游戏），默认 false；只有样式 2 显示，样式 1 忽略。
   * 由配置决定，金额由页面通过 jackpot 提供
   */
  showJackpot?: boolean
  /** 奖池金额，已格式化（不带货币符号）；不传时不显示奖池大图 */
  jackpot?: string
}

export type GameGridEmits = {
  /** 点击游戏，参数为游戏的 id */
  select: [id: string]
}
