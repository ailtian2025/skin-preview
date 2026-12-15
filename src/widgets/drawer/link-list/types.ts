/** 抽屉快捷链接各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface DrawerLink {
  /** 唯一标识，点击时随 select 事件发出 */
  key: string
  /** 名称，已翻译 */
  label: string
  /** 图标地址：只取形状（透明度），由样式按品牌主色着色，跟随主题 */
  icon: string
}

export interface DrawerLinkListProps {
  /** 链接，按顺序从上到下排列 */
  links: readonly DrawerLink[]
}

export type DrawerLinkListEmits = {
  /** 点击了某个链接，参数为它的 key */
  select: [key: string]
}
