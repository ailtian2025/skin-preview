/** 支付方式各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface PaymentMethod {
  /** 唯一标识，用作渲染的 key */
  key: string
  /** 支付方式名称（专有名词），作为 logo 的替代文字 */
  name: string
  /** logo 地址 */
  logo: string
}

export interface PaymentMethodsProps {
  items: readonly PaymentMethod[]
}
