export interface ProfileAccountCardProps {
  account: {
    name: string
    id: string
    avatar?: string
    balance: string
    currency: string
    bonus: string
    level: string
  } | null
  title: string
  loginLabel: string
  registerLabel: string
  balanceLabel: string
  bonusLabel: string
  depositLabel: string
  copyLabel: string
  refreshLabel: string
  detailsLabel: string
}

export type ProfileAccountCardEmits = {
  login: []
  register: []
  deposit: []
  copy: []
  refresh: []
  details: []
}
