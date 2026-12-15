/** 抽屉游戏卡片各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface DrawerGameCardGame {
  /** 唯一标识，点击时随 open-game 事件发出 */
  id: string
  /** 游戏名（专有名词），作为按钮的无障碍名称 */
  name: string
  /** 竖版封面图地址 */
  image: string
}

export interface DrawerGameCardProps {
  /** 标题，已翻译，如「热门游戏」 */
  title: string
  /** 标题下方的说明，已翻译；不传不显示 */
  subtitle?: string
  /** 标题前的图标地址；不传不显示 */
  icon?: string
  /** 卡片中展示的游戏，按顺序排成一行，放不下的不显示 */
  games: readonly DrawerGameCardGame[]
}

export type DrawerGameCardEmits = {
  /** 点击了某个游戏，参数为它的 id */
  'open-game': [id: string]
}
