export interface AmountFieldsProps {
  paymentLabel: string
  paymentOptions: readonly { key: string; label: string; icon?: string }[]
  payment: string
  gift: string
  amountLabel: string
  currencySymbol: string
  amount: string
  amountRange: string
  amountError: string
  extraLabel: string
  extra: string
}

export type AmountFieldsEmits = {
  'select-payment': [key: string]
  'change-amount': [value: string]
}
