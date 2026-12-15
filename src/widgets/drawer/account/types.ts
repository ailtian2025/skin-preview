/** 抽屉账户栏各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

/** 注册按钮右上角的奖励角标，例如 { prefix: 'R$', text: '+999' } */
export interface DrawerAccountBadge {
  /** 前缀，通常是货币符号，字号较小 */
  prefix?: string
  text: string
}

export interface DrawerAccountProps {
  /**
   * 已登录时传入格式化好的余额（含货币符号），显示余额和充值按钮；
   * 不传表示未登录，显示登录、注册按钮
   */
  balance?: string
  /** 已登录时的账号（如手机号、用户名）；样式 2 显示在头像右侧，样式 1 不显示 */
  account?: string
  /** 头像地址；样式 2 显示，不传时显示空白圆形 */
  avatar?: string
  /** 已格式化的用户 ID 文字，如「ID:2398347」；样式 2 显示在账号下方 */
  userId?: string
  /** 余额下方的说明文字，如「账户余额」 */
  balanceLabel: string
  /** 充值按钮文字 */
  depositLabel: string
  loginLabel: string
  registerLabel: string
  /** 注册按钮的奖励角标；不传不显示 */
  registerBadge?: DrawerAccountBadge
}

export type DrawerAccountEmits = {
  login: []
  register: []
  deposit: []
}
