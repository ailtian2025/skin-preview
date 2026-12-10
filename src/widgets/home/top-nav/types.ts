/** 顶部导航栏各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

/** 注册按钮右上角的奖励角标，例如 { prefix: 'R$', text: '+999' } */
export interface TopNavBadge {
  /** 前缀，通常是货币符号，字号较小 */
  prefix?: string
  text: string
}

export interface TopNavProps {
  /** 品牌图形（透明底图片地址） */
  brandMark: string
  /** 品牌名，logo 第一行 */
  brandName: string
  /** 品牌副标题，logo 第二行 */
  brandTagline?: string
  /** 菜单按钮的无障碍名称 */
  menuLabel: string
  /** 语言按钮的无障碍名称 */
  languageLabel: string
  loginLabel: string
  registerLabel: string
  /** 充值按钮的无障碍名称（已登录时显示） */
  depositLabel: string
  /**
   * 已登录时传入格式化好的余额，显示余额和充值按钮；
   * 不传表示未登录，显示登录、注册按钮
   */
  balance?: string
  /** 注册按钮的奖励角标；不传不显示 */
  registerBadge?: TopNavBadge
}

export type TopNavEmits = {
  menu: []
  language: []
  login: []
  register: []
  deposit: []
}
