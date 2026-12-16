export interface BonusToggleProps {
  label: string
  checked: boolean
}

export type BonusToggleEmits = { toggle: [checked: boolean] }
