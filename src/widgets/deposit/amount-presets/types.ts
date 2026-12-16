export const LAYOUTS = ['three-columns', 'two-columns'] as const
export type AmountPresetsLayout = (typeof LAYOUTS)[number]

export interface AmountPresetsProps {
  title: string
  badgeLabel: string
  presets: readonly { label: string; hot: boolean }[]
  selected: number | null
  layout?: AmountPresetsLayout
}

export type AmountPresetsEmits = { select: [index: number] }
