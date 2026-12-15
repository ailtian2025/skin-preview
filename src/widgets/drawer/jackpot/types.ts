/** 抽屉奖池各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface DrawerJackpotProps {
  /** 标题，已翻译，如「奖池」 */
  title: string
  /** 货币符号，如 R$ */
  currency: string
  /** 奖池金额，已按当前语言格式化、不含货币符号，如 1,286,435,447,447 */
  amount: string
}
