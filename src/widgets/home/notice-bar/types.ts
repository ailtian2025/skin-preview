/** 公告与搜索各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface NoticeMessage {
  id: string
  /** 一条播报，已格式化好的文字；多个空格会原样保留 */
  text: string
}

export interface NoticeBarProps {
  /** 滚动播报的内容，多于一条时轮流显示 */
  messages: readonly NoticeMessage[]
  /** 右侧的数量（如未读公告数），已格式化；不传或为空不显示 */
  count?: string
  /** 每条停留的时间（毫秒），默认 3000 */
  interval?: number
  /** 公告条的无障碍名称 */
  noticeLabel: string
  /** 搜索按钮的无障碍名称 */
  searchLabel: string
}

export type NoticeBarEmits = {
  /** 点击公告条 */
  open: []
  /** 点击搜索 */
  search: []
}
