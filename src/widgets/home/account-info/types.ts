/** 账户信息各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface AccountInfoProps {
  /**
   * 已登录时的账号（如手机号、用户名），显示头像、账号、ID 和余额；
   * 不传表示未登录，显示登录、注册按钮
   */
  account?: string
  /** 头像地址；不传时显示空白圆形 */
  avatar?: string
  /** 已格式化的用户 ID 文字，如「ID:2398347」；不传不显示 */
  userId?: string
  /** 已格式化的余额 */
  balance?: string
  /** 余额下方的说明文字，如「账户余额」 */
  balanceLabel: string
  /** 钱包按钮（点击去充值）的无障碍名称 */
  depositLabel: string
  loginLabel: string
  registerLabel: string
}

export type AccountInfoEmits = {
  /** 点击头像或账号 */
  profile: []
  /** 点击余额或钱包 */
  deposit: []
  login: []
  register: []
}
