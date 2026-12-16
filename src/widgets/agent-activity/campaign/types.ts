export type RewardStatus = 'available' | 'claimed' | 'locked'

export interface CampaignReward {
  id: string
  amount: string
  threshold: string
  countLabel: string
  status: RewardStatus
}

export interface CampaignProps {
  preview?: boolean
  shareTitle: string
  shareLink: string
  linkLabel: string
  copyLabel: string
  teamTitle: string
  teamSummary: string
  teamDetailsLabel: string
  rewardsTitle: string
  rewards: readonly CampaignReward[]
  validInvitesLabel: string
  bonusLabel: string
  statusLabels: Record<RewardStatus, string>
  qualificationTitle: string
  qualifications: readonly { label: string; minimum: string }[]
  rulesTitle: string
  currencyNote: string
  rules: readonly string[]
}

export type CampaignEmits = {
  copy: []
  share: [channel: string]
  team: []
  reward: [id: string]
}
