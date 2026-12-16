export const STATES = ['regular', 'max-level'] as const
export type ProfileVipState = (typeof STATES)[number]

export interface ProfileVipCardProps {
  state?: ProfileVipState
  currentLevel: string
  currentLabel: string
  nextLevel: string
  progress: number
  criteriaLabel: string
  detailsLabel: string
  criteria: readonly { label: string; amount: string; progress: string }[]
}

export type ProfileVipCardEmits = { details: [] }
