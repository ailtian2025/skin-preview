export interface ChannelTabsProps {
  title: string
  tabs: readonly { key: string; label: string }[]
  active: string
}

export type ChannelTabsEmits = { select: [key: string] }
