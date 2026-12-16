import { defineStore } from 'pinia'
import { computed, reactive } from 'vue'
import {
  LAYOUT_SECTIONS,
  PAGE_LAYOUT,
  type BonusesLayout,
  type DepositLayout,
  type HomeLayout,
  type LayoutSection,
  type PageLayoutConfig,
  type ProfileLayout,
  type SlotConfig,
} from '@/config/page-layout'
import {
  hasLayout,
  hasState,
  hasVariant,
  hasWidth,
  isWidgetGroup,
  layoutOf,
  stateOf,
  widthOf,
  type LayoutItem,
  type WidgetConfig,
} from '@/widgets/registry'

/** 在列表中（含模块组内）找到 id 对应的项，并返回它所在的列表 */
function locate(list: LayoutItem[], id: string): { list: LayoutItem[]; item: LayoutItem } | null {
  for (const item of list) {
    if (item.id === id) return { list, item }
    if (isWidgetGroup(item)) {
      const found = locate(item.children, id)
      if (found) return found
    }
  }
  return null
}

/** 只保留要显示的项；模块组只保留要显示的部件，一个都不显示时整组不渲染 */
function visibleItems(list: readonly LayoutItem[]): LayoutItem[] {
  return list.flatMap((item): LayoutItem[] => {
    if (item.enabled === false) return []
    if (!isWidgetGroup(item)) return [item]
    const children = item.children.filter((child) => child.enabled !== false)
    return children.length ? [{ ...item, children }] : []
  })
}

/** 样式切换作用的对象：部件本身，或模块组的外框（没有外框的组没有样式） */
function variantTarget(item: LayoutItem): WidgetConfig | undefined {
  return isWidgetGroup(item) ? item.frame : item
}

/* ------------------------------------------------------------------------------------------------
 * 地址栏参数：左侧面板的修改保存在地址栏里，刷新或分享链接后还原；只记录与配置文件不同的部分。
 *
 *   ?tabBar=2&drawer=~right*60&header=top-nav.2&modules=notice:off,ranking@5,games-hot.3(hot-providers~tile,hot-more:off)&drawerModules=jackpot@2
 *
 * - 固定部件（PAGE_LAYOUT.layout）：参数名是槽位名，值写成 [<样式>][~<布局>][*<宽度>]，只写改动过的部分，
 *   如 tabBar=2、drawer=~right*60（右侧弹出、宽 60%）
 * - 模块列表：参数名见 LAYOUT_SECTIONS，值是改动过的项，用逗号分隔，每项写成
 *     <id>[.<样式>][~<布局>][!<状态>][@<位置>][:on|:off][(<组内改动的项>)]
 *   .<样式>：样式编号，模块组是外框的样式；~<布局>：布局名（部件有多种布局时）；@<位置>：在所在列表中的位置，从 1 开始；
 *   !<状态>：部件的展示状态名，如 profileModules=vip!max-level
 *   :off / :on：隐藏 / 显示；括号里是模块组内改动的部件，写法相同，位置按组内计算
 * - 顺序只记录"移动过"的项：与默认顺序的最长公共子序列之外的项。还原时先把它们取出，再按位置从小到大插回
 * - 配置文件改过之后，旧链接里不存在的 id、不存在的样式编号或布局会被忽略，没提到的模块按配置文件显示
 * ---------------------------------------------------------------------------------------------- */

type LayoutSlot = keyof PageLayoutConfig['layout']
const LAYOUT_SLOTS = Object.keys(PAGE_LAYOUT.layout) as LayoutSlot[]
const INITIAL_SECTIONS: Record<LayoutSection, readonly LayoutItem[]> = {
  ...PAGE_LAYOUT.home,
  bonusesHeader: PAGE_LAYOUT.bonuses.header,
  bonusesModules: PAGE_LAYOUT.bonuses.modules,
  depositHeader: PAGE_LAYOUT.deposit.header,
  depositModules: PAGE_LAYOUT.deposit.modules,
  profileHeader: PAGE_LAYOUT.profile.header,
  profileModules: PAGE_LAYOUT.profile.modules,
  agentActivityModules: PAGE_LAYOUT.agentActivityModules,
  drawerModules: PAGE_LAYOUT.drawerModules,
}

/** 固定部件的参数值：[<样式>][~<布局>][*<宽度>] */
const SLOT_RE = /^(\d+)?(?:~([\w-]+))?(?:\*(\d+))?$/

/** 生成固定部件的参数值，与配置文件相同时为空字符串 */
function encodeSlot(current: SlotConfig, initial: SlotConfig): string {
  let value = ''
  if (current.variant !== initial.variant) value += current.variant
  const layout = layoutOf(current)
  if (layout !== layoutOf(initial)) value += `~${layout}`
  const width = widthOf(current)
  if (width !== widthOf(initial)) value += `*${width}`
  return value
}

/** 布局占用的地址栏参数名，其他参数不受影响 */
export const LAYOUT_QUERY_KEYS: readonly string[] = [...LAYOUT_SLOTS, ...LAYOUT_SECTIONS]

/** current 相对 initial 移动过的 id：两者最长公共子序列之外的项 */
function movedIds(initial: readonly string[], current: readonly string[]): Set<string> {
  const width = current.length + 1
  // lcs[i * width + j]：initial[i..] 与 current[j..] 的最长公共子序列长度
  const lcs = Array.from({ length: (initial.length + 1) * width }, () => 0)
  const at = (i: number, j: number) => lcs[i * width + j] ?? 0
  for (let i = initial.length - 1; i >= 0; i--) {
    for (let j = current.length - 1; j >= 0; j--) {
      lcs[i * width + j] =
        initial[i] === current[j] ? at(i + 1, j + 1) + 1 : Math.max(at(i + 1, j), at(i, j + 1))
    }
  }
  const kept = new Set<string>()
  for (let i = 0, j = 0; i < initial.length && j < current.length;) {
    const id = current[j] ?? ''
    if (initial[i] === id) {
      kept.add(id)
      i++
      j++
    } else if (at(i + 1, j) >= at(i, j + 1)) i++
    else j++
  }
  return new Set(current.filter((id) => !kept.has(id)))
}

/** 生成一个列表中改动过的项 */
function encodeItems(current: readonly LayoutItem[], initial: readonly LayoutItem[]): string[] {
  const initialById = new Map(initial.map((item) => [item.id, item]))
  const moved = movedIds(
    initial.map((item) => item.id),
    current.map((item) => item.id),
  )
  return current.flatMap((item, index) => {
    const base = initialById.get(item.id)
    if (!base) return []
    let token = ''
    const variant = variantTarget(item)?.variant
    if (variant !== variantTarget(base)?.variant) token += `.${variant}`
    if (!isWidgetGroup(item) && !isWidgetGroup(base)) {
      const layout = layoutOf(item)
      if (layout !== layoutOf(base)) token += `~${layout}`
      const state = stateOf(item)
      if (state !== stateOf(base)) token += `!${state}`
    }
    if (moved.has(item.id)) token += `@${index + 1}`
    const enabled = item.enabled !== false
    if (enabled !== (base.enabled !== false)) token += enabled ? ':on' : ':off'
    if (isWidgetGroup(item) && isWidgetGroup(base)) {
      const children = encodeItems(item.children, base.children)
      if (children.length) token += `(${children.join(',')})`
    }
    return token ? [item.id + token] : []
  })
}

interface ItemChange {
  id: string
  variant?: number
  layout?: string
  state?: string
  position?: number
  enabled?: boolean
  children: ItemChange[]
}

const TOKEN_RE = /^([\w-]+)(?:\.(\d+))?(?:~([\w-]+))?(?:!([\w-]+))?(?:@(\d+))?(?::(on|off))?(?:\((.*)\))?$/

/** 按顶层的逗号拆分（括号里的逗号属于组内的项） */
function splitTokens(text: string): string[] {
  const tokens: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char === '(') depth++
    else if (char === ')') depth = Math.max(0, depth - 1)
    else if (char === ',' && depth === 0) {
      tokens.push(text.slice(start, i))
      start = i + 1
    }
  }
  tokens.push(text.slice(start))
  return tokens.filter(Boolean)
}

/** 解析一个列表的改动；写错的项直接跳过 */
function decodeItems(text: string): ItemChange[] {
  return splitTokens(text).flatMap((token): ItemChange[] => {
    const match = TOKEN_RE.exec(token)
    if (!match) return []
    const [, id = '', variant, layout, state, position, enabled, children] = match
    return [
      {
        id,
        variant: variant ? Number(variant) : undefined,
        layout,
        state,
        position: position ? Number(position) : undefined,
        enabled: enabled ? enabled === 'on' : undefined,
        children: children ? decodeItems(children) : [],
      },
    ]
  })
}

/** 把改动应用到列表上（就地修改） */
function applyItems(list: LayoutItem[], changes: readonly ItemChange[]) {
  const byId = new Map(list.map((item) => [item.id, item]))
  const moves = new Map<LayoutItem, number>()
  for (const change of changes) {
    const item = byId.get(change.id)
    if (!item) continue
    const target = variantTarget(item)
    if (target && change.variant !== undefined && hasVariant(target.widget, change.variant)) {
      target.variant = change.variant
    }
    if (!isWidgetGroup(item)) {
      if (change.layout && hasLayout(item.widget, change.layout)) item.layout = change.layout
      // VIP 卡片旧链接里的样式 2 对应满级状态。
      const state = change.state ?? (item.widget === 'profile/vip-card' && change.variant === 2 ? 'max-level' : undefined)
      if (state && hasState(item.widget, state)) item.state = state
    }
    if (change.enabled !== undefined) item.enabled = change.enabled
    if (isWidgetGroup(item)) applyItems(item.children, change.children)
    if (change.position !== undefined && change.position >= 1) moves.set(item, change.position)
  }
  if (!moves.size) return
  const ordered = list.filter((item) => !moves.has(item))
  for (const [item, position] of [...moves].sort((a, b) => a[1] - b[1])) {
    ordered.splice(Math.min(position - 1, ordered.length), 0, item)
  }
  list.splice(0, list.length, ...ordered)
}

/**
 * 当前的页面布局：初始值来自 src/config/page-layout.ts，再叠加地址栏参数中的改动；左侧「页面布局」面板通过这里的方法修改。
 * 页面（views）把公共部件和可见模块传给 features，features 用 resolveWidget() 取得组件并按顺序渲染。
 * 模块用「列表 + id」定位（列表见 LayoutSection），模块组内的部件也一样。
 * query 是当前布局对应的地址栏参数，由 src/router 同步到地址栏。
 */
export const usePageLayoutStore = defineStore('page-layout', () => {
  const layout = reactive<PageLayoutConfig['layout']>(structuredClone(PAGE_LAYOUT.layout))
  /** 首页的全部模块（含未勾选的），按顶部区 / 内容模块分组，供左侧面板编辑 */
  const home = reactive<HomeLayout>(structuredClone(PAGE_LAYOUT.home))
  /** 优惠页的全部模块（含未勾选的），按顶部区 / 内容模块分组，供左侧面板编辑 */
  const bonuses = reactive<BonusesLayout>(structuredClone(PAGE_LAYOUT.bonuses))
  const deposit = reactive<DepositLayout>(structuredClone(PAGE_LAYOUT.deposit))
  const profile = reactive<ProfileLayout>(structuredClone(PAGE_LAYOUT.profile))
  const agentActivityModules = reactive(structuredClone(PAGE_LAYOUT.agentActivityModules))
  /** 抽屉的全部内容模块（含未勾选的），供左侧面板编辑 */
  const drawerModules = reactive<LayoutItem[]>(structuredClone(PAGE_LAYOUT.drawerModules))

  const sections: Record<LayoutSection, LayoutItem[]> = {
    ...home,
    bonusesHeader: bonuses.header,
    bonusesModules: bonuses.modules,
    depositHeader: deposit.header,
    depositModules: deposit.modules,
    profileHeader: profile.header,
    profileModules: profile.modules,
    agentActivityModules,
    drawerModules,
  }

  // 首屏直接按地址栏参数渲染，不会先显示默认布局再跳变
  const params = new URLSearchParams(window.location.search)
  for (const slot of LAYOUT_SLOTS) {
    const [, variant, layoutName, width] = SLOT_RE.exec(params.get(slot) ?? '') ?? []
    if (variant) setLayoutVariant(slot, Number(variant))
    if (layoutName) setLayoutLayout(slot, layoutName)
    if (width) setLayoutWidth(slot, Number(width))
  }
  for (const section of LAYOUT_SECTIONS) {
    const value = params.get(section)
    if (value) applyItems(sections[section], decodeItems(value))
  }

  /** 当前布局对应的地址栏参数：只包含与配置文件不同的部分，参数名见 LAYOUT_QUERY_KEYS */
  const query = computed(() => {
    const result: Record<string, string> = {}
    for (const slot of LAYOUT_SLOTS) {
      const value = encodeSlot(layout[slot], PAGE_LAYOUT.layout[slot])
      if (value) result[slot] = value
    }
    for (const section of LAYOUT_SECTIONS) {
      const tokens = encodeItems(sections[section], INITIAL_SECTIONS[section])
      if (tokens.length) result[section] = tokens.join(',')
    }
    return result
  })
  /** 首页实际渲染的模块 */
  const visibleHome = computed<HomeLayout>(() => ({
    header: home.header.filter((entry) => entry.enabled !== false),
    modules: visibleItems(home.modules),
  }))
  /** 优惠页实际渲染的模块 */
  const visibleBonuses = computed<BonusesLayout>(() => ({
    header: bonuses.header.filter((entry) => entry.enabled !== false),
    modules: bonuses.modules.filter((entry) => entry.enabled !== false),
  }))
  const visibleDeposit = computed<DepositLayout>(() => ({
    header: deposit.header.filter((entry) => entry.enabled !== false),
    modules: deposit.modules.filter((entry) => entry.enabled !== false),
  }))
  const visibleProfile = computed<ProfileLayout>(() => ({
    header: profile.header.filter((entry) => entry.enabled !== false),
    modules: profile.modules.filter((entry) => entry.enabled !== false),
  }))
  const visibleAgentActivityModules = computed(() => agentActivityModules.filter((item) => item.enabled !== false))
  /** 抽屉实际渲染的内容模块 */
  const visibleDrawerModules = computed(() => visibleItems(drawerModules))

  function setLayoutVariant(slot: LayoutSlot, variant: number) {
    if (hasVariant(layout[slot].widget, variant)) layout[slot].variant = variant
  }

  /** 切换公共部件的布局（部件在 types.ts 中导出 LAYOUTS 时才有多种布局，如抽屉的弹出方向） */
  function setLayoutLayout(slot: LayoutSlot, name: string) {
    if (hasLayout(layout[slot].widget, name)) layout[slot].layout = name
  }

  /** 调整公共部件的宽度（部件在 types.ts 中导出 WIDTH 时才能调，如抽屉）；不在范围内或不在档位上时忽略 */
  function setLayoutWidth(slot: LayoutSlot, width: number) {
    if (hasWidth(layout[slot].widget, width)) layout[slot].width = width
  }

  /** 切换部件的样式；对模块组切换的是它外框的样式 */
  function setItemVariant(section: LayoutSection, id: string, variant: number) {
    const item = locate(sections[section], id)?.item
    const target = item && variantTarget(item)
    if (target && hasVariant(target.widget, variant)) target.variant = variant
  }

  /** 切换部件的布局（部件在 types.ts 中导出 LAYOUTS 时才有多种布局） */
  function setItemLayout(section: LayoutSection, id: string, layout: string) {
    const item = locate(sections[section], id)?.item
    if (item && !isWidgetGroup(item) && hasLayout(item.widget, layout)) item.layout = layout
  }

  function setItemState(section: LayoutSection, id: string, state: string) {
    const item = locate(sections[section], id)?.item
    if (item && !isWidgetGroup(item) && hasState(item.widget, state)) item.state = state
  }

  /** 在所在列表内上移（offset = -1）或下移（offset = 1）一位：模块组整体移动，组内的部件只在组内移动 */
  function moveItem(section: LayoutSection, id: string, offset: number) {
    const found = locate(sections[section], id)
    if (!found) return
    const { list } = found
    const from = list.indexOf(found.item)
    const to = from + offset
    if (to < 0 || to >= list.length) return
    const [item] = list.splice(from, 1)
    if (item) list.splice(to, 0, item)
  }

  /** 勾选 / 取消勾选：控制模块（或整个模块组）是否显示 */
  function setItemEnabled(section: LayoutSection, id: string, enabled: boolean) {
    const item = locate(sections[section], id)?.item
    if (item) item.enabled = enabled
  }

  /**
   * 左侧面板缩略图用：正在显示的某一项（含模块组内的部件）换成指定样式或状态后的副本，不修改布局；
   * 模块组换的是外框的样式。该项没有显示、没有这个样式或模块组没有外框时返回 undefined
   */
  function previewItem(
    section: LayoutSection,
    id: string,
    variant: number,
    state?: string,
  ): LayoutItem | undefined {
    const item = locate(visibleItems(sections[section]), id)?.item
    const target = item && variantTarget(item)
    if (!item || !target || !hasVariant(target.widget, variant)) return undefined
    if (isWidgetGroup(item)) return { ...item, frame: { ...target, variant } }
    return { ...item, variant, state: state && hasState(item.widget, state) ? state : item.state }
  }

  return {
    layout,
    home,
    visibleHome,
    bonuses,
    visibleBonuses,
    deposit,
    visibleDeposit,
    profile,
    visibleProfile,
    agentActivityModules,
    visibleAgentActivityModules,
    drawerModules,
    visibleDrawerModules,
    query,
    previewItem,
    setLayoutVariant,
    setLayoutLayout,
    setLayoutWidth,
    setItemVariant,
    setItemLayout,
    setItemState,
    moveItem,
    setItemEnabled,
  }
})
