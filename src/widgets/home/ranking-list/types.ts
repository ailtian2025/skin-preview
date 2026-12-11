/** 排行榜名次列表各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface RankingListEntry {
  /** 唯一标识，用作渲染的 key */
  id: string
  /** 名次，已格式化（如 04） */
  rank: string
  /** 用户名，已脱敏 */
  name: string
  /** 金额，已格式化 */
  amount: string
  /** 头像地址 */
  avatar: string
}

export interface RankingListProps {
  /** 前三名之后的名次，按名次排列 */
  entries: readonly RankingListEntry[]
  /** 表头文案，已翻译（样式 2 显示）；不传不显示表头 */
  headers?: { rank: string; user: string; amount: string }
}
