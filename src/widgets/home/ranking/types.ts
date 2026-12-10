/** 排行榜各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface RankingEntry {
  /** 唯一标识，用作渲染的 key */
  id: string
  /** 名次，已格式化（如 04），列表行显示 */
  rank: string
  /** 名次标记，已翻译（如 NO1），前三名领奖台上的装饰大字 */
  mark: string
  /** 用户名，已脱敏 */
  name: string
  /** 金额，已格式化 */
  amount: string
  /** 头像地址 */
  avatar: string
}

export interface RankingProps {
  /** 标题，已翻译 */
  title: string
  /** 按名次排列的榜单；前三名在领奖台上，其余在下方列表 */
  entries: readonly RankingEntry[]
}
