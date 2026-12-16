export interface ProfileMenuEntry {
  key: string
  label: string
  icon: string
  accent?: boolean
  badge?: string
  value?: string
  valueIcon?: string
}

export interface ProfileMenuProps {
  title: string
  entries: readonly ProfileMenuEntry[]
  centered?: boolean
}

export type ProfileMenuEmits = { select: [key: string] }
