export type DepositMode = 'online' | 'offline'

export interface HeaderProps {
  mode: DepositMode
  title: string
  historyLabel: string
  closeLabel: string
  supportIntro: string
  supportLead: string
  supportLabel: string
  supportThanks: string
  onlineLabel: string
  offlineLabel: string
  latestLabel: string
}

export type HeaderEmits = {
  'select-mode': [mode: DepositMode]
  history: []
  support: []
  close: []
}
