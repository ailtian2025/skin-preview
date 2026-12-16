/** 优惠页活动列表各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface BonusEvent {
  key: string
  /** 活动 banner 图（宽高比约 2.54 : 1，顶部对齐，超出 banner 区域的部分裁掉） */
  image: string
  /** 压在 banner 左侧的宣传文字，每项一行；不传时只显示图片 */
  headline?: ReadonlyArray<string>
  /** 活动名称 */
  title: string
  /** 格式化好的截止时间说明，例如「截止 2024/5/4 04:00:00」 */
  deadline: string
  /** 右侧状态按钮的文字，例如「进行中」「已结束」 */
  action: string
  /** 已结束：状态按钮变暗 */
  ended?: boolean
  /** 有未读的新内容：卡片右上角显示提示红点 */
  unread?: boolean
}

export interface EventListProps {
  events: ReadonlyArray<BonusEvent>
}

export type EventListEmits = {
  select: [key: string]
}
