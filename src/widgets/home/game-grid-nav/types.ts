/** 标题栏各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface GameGridNavProps {
  /** 标题，已翻译 */
  title: string
  /** 标题前的图标地址 */
  icon: string
  /** 右侧「查看全部」按钮的文字，已翻译 */
  actionLabel: string
  /** 按钮后的数量（如游戏总数），已格式化；不传不显示 */
  count?: string
}

export type GameGridNavEmits = {
  /** 点击「查看全部」 */
  action: []
}
