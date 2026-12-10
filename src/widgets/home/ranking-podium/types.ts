/** 排行榜前三名各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface RankingPodiumEntry {
  /** 唯一标识，用作渲染的 key */
  id: string
  /** 名次标记，已翻译（如 NO1），领奖台上的装饰大字 */
  mark: string
  /** 用户名，已脱敏 */
  name: string
  /** 金额，已格式化 */
  amount: string
  /** 头像地址 */
  avatar: string
}

export interface RankingPodiumProps {
  /** 标题，已翻译 */
  title: string
  /** 前三名，按名次排列（第 1、2、3 名）；多出的项不显示 */
  entries: readonly RankingPodiumEntry[]
}
