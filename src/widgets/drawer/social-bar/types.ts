/** 抽屉社交账号栏各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface DrawerSocial {
  /** 唯一标识，点击时随 select-social 事件发出 */
  key: string
  /** 名称（专有名词），作为按钮的无障碍名称 */
  name: string
  /** 图标地址 */
  icon: string
}

export interface DrawerSocialBarProps {
  /** 社交账号，按顺序从左到右排列 */
  socials: readonly DrawerSocial[]
  /** 在线客服入口的文字，已翻译；样式 2 显示在社交图标左侧，不传不显示入口 */
  supportLabel?: string
  /** 在线客服入口的图标地址（只取形状，按品牌辅色着色） */
  supportIcon?: string
}

export type DrawerSocialBarEmits = {
  /** 点击了某个社交账号，参数为它的 key */
  'select-social': [key: string]
  /** 点击了在线客服入口 */
  support: []
}
