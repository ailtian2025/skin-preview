/** 优惠页分类标签各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface CategoryTab {
  key: string
  label: string
}

export interface CategoryTabsProps {
  tabs: ReadonlyArray<CategoryTab>
  /** 当前选中的标签 key */
  active: string
}

export type CategoryTabsEmits = {
  select: [key: string]
}
