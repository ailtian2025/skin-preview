<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import PageLayoutRow, { type DropPosition } from '@/features/shell/PageLayoutRow.vue'
import PageLayoutOptions from '@/features/shell/PageLayoutOptions.vue'
import { previewSelector } from '@/features/shell/PageLayoutPreview.vue'

/**
 * 页面布局面板：切换公共部件（如底部导航）的样式；下面是当前场景的页面配置（page），由上层按场景切换：
 * 首页是首页模块（可勾选是否显示、切换样式、调整顺序）；抽屉打开时是抽屉的配置，抽屉本身的样式、布局、宽度直接显示在第一栏，
 * 以后抽屉的内容模块才在右侧展开；没有配置的页面显示提示。
 * 面板分三栏，宽度相同、与屏幕同高、各自滚动，逐级向右展开：
 * - 第一栏：公共部件和当前页面配置的列表（首页模块按顶部区、内容模块分组），每项一行；场景切换后原来展开的项自动收起；
 * - 第二栏：点击第一栏的行后展开它的选项（样式，有多种布局时再列出布局）；模块组展开的是外框样式和组内的模块列表；
 * - 第三栏：点击第二栏的组内模块或状态设置后展开对应选项。
 * 每栏同时只展开一项，再次点击该行、点栏右上角的收起按钮或按 Esc（先收最右边一栏）收起。未勾选的模块不能展开。
 * 首页模块只能在所在分组内调整顺序，组内的模块只能在组内调整顺序：用上移下移按钮，或按住整行拖到同一列表的其他位置。
 * 展开的栏中每个样式选项都有缩略图：面板只提供空的格子，通过 previews 事件告诉上层当前有哪些格子，由页面把部件渲染进去。
 * 位于应用外壳（.page 之外），跟随当前主题，直接使用 --ep- 语义变量。所有修改都通过事件交给上层。
 */
interface LayoutRow {
  /** 公共部件为配置中的位置名（如 tabBar），首页模块为模块 id */
  id: string
  title: string
  variant: number
  variants: ReadonlyArray<{ value: number; label: string }>
  /** 首页模块是否显示 */
  enabled?: boolean
  /** 当前布局；部件只有一种布局时不传 */
  layout?: string
  /** 布局选项；部件只有一种布局时为空 */
  layouts?: ReadonlyArray<{ value: string; label: string }>
  state?: string
  states?: ReadonlyArray<{ value: string; label: string }>
  /** 当前宽度（百分比）；部件不能调宽度时不传 */
  width?: number
  /** 宽度的范围和档位；部件不能调宽度时不传 */
  widthRange?: { min: number; max: number; step: number }
}

/** 模块组：组内的模块作为子项；有外框时 variant / variants 是外框的样式 */
interface GroupRow {
  id: string
  title: string
  enabled: boolean
  variant?: number
  variants?: LayoutRow['variants']
  children: readonly LayoutRow[]
}

type HomeRow = LayoutRow | GroupRow

/**
 * 一张缩略图：把 id 对应的部件（模块组为整组，换的是外框样式）按 variant 渲染到 target（CSS 选择器）指向的格子中。
 * group 为首页分组 id，公共部件为 null
 */
interface LayoutPreview {
  target: string
  group: string | null
  id: string
  variant: number
  state?: string
}

interface HomeGroup {
  /** 分组标识，原样随事件抛出（如 header、modules） */
  id: string
  title: string
  rows: readonly HomeRow[]
}

/**
 * 当前场景的页面配置：
 * - inline：直接显示选项、不需要展开的部件（如抽屉本身的样式、布局、宽度），修改时发出 layout-* 事件，id 为槽位名；
 * - slots：与公共部件一样、点击后在右侧展开的行，修改时同样发出 layout-* 事件；
 * - groups：首页模块的分组，修改时发出 home-* / move / toggle 事件；
 * - empty：两者都没有时显示的提示
 */
interface PageConfig {
  title: string
  inline: readonly LayoutRow[]
  slots: readonly LayoutRow[]
  groups: readonly HomeGroup[]
  empty: string
}

/** 第二栏展开的一项：group 为首页分组 id，公共部件为 null */
interface OpenEntry {
  key: string
  group: string | null
  row: HomeRow
}

const props = defineProps<{
  /** 公共部件 */
  layout: readonly LayoutRow[]
  /** 当前场景的页面配置 */
  page: PageConfig
}>()

const emit = defineEmits<{
  'layout-variant': [slot: string, variant: number]
  /** 公共部件切换布局（如抽屉的弹出方向） */
  'layout-layout': [slot: string, layout: string]
  /** 公共部件调整宽度（百分比） */
  'layout-width': [slot: string, width: number]
  'home-variant': [group: string, id: string, variant: number]
  'home-layout': [group: string, id: string, layout: string]
  'home-state': [group: string, id: string, state: string]
  move: [group: string, id: string, offset: number]
  toggle: [group: string, id: string, enabled: boolean]
  /** 当前展开的栏中需要渲染的缩略图；全部收起时为空数组 */
  previews: [previews: readonly LayoutPreview[]]
  /** 展开了首页的模块、模块组或组内的模块（收起时不发出），group 为它所在的首页分组 */
  select: [group: string, id: string]
}>()

const { t, locale } = useI18n()

const isGroupRow = (row: HomeRow): row is GroupRow => 'children' in row

const layoutsOf = (row: HomeRow) => (isGroupRow(row) ? [] : (row.layouts ?? []))
const layoutOf = (row: HomeRow) => (isGroupRow(row) ? undefined : row.layout)
const widthRangeOf = (row: HomeRow) => (isGroupRow(row) ? undefined : row.widthRange)
const widthOf = (row: HomeRow) => (isGroupRow(row) ? undefined : row.width)

/** 宽度按当前语言显示成百分比，如 60% */
const formatWidth = (width: number) =>
  new Intl.NumberFormat(locale.value, { style: 'percent' }).format(width / 100)

/** 行右侧的摘要：有多种布局时显示当前布局，能调宽度时显示当前宽度；样式不显示名称，看展开后的缩略图 */
const summaryLabel = (row: HomeRow) => {
  const layout = layoutsOf(row).find((option) => option.value === layoutOf(row))?.label
  const width = widthOf(row)
  return [layout, width === undefined ? undefined : formatWidth(width)].filter(Boolean).join(' · ')
}

/** 有可以展开的内容：有样式 / 布局 / 宽度选项，或者是模块组（展开后列出组内的模块） */
const expandable = (row: HomeRow) =>
  !!row.variants?.length || layoutsOf(row).length > 0 || !!widthRangeOf(row) || isGroupRow(row)
/** 首页模块勾选后才能展开；公共部件没有 enabled，总是可以展开 */
const canOpen = (row: HomeRow) => row.enabled !== false && expandable(row)
/** 摘要只在能展开时显示，未勾选的模块不显示 */
const rowSummary = (row: HomeRow) => (canOpen(row) ? summaryLabel(row) : '')

const homeGroups = computed(() => props.page.groups.filter((group) => group.rows.length))

// ---- 逐级展开 ----

const layoutKey = (id: string) => `layout:${id}`
const homeKey = (group: string, id: string) => `home:${group}:${id}`
const childKey = (id: string) => `child:${id}`

/** 第一栏所有的行，按 key 查找；数据更新后展开的栏随之更新 */
const entries = computed(() => {
  const map = new Map<string, OpenEntry>()
  for (const row of [...props.layout, ...props.page.slots]) {
    const key = layoutKey(row.id)
    map.set(key, { key, group: null, row })
  }
  for (const group of homeGroups.value) {
    for (const row of group.rows) {
      const key = homeKey(group.id, row.id)
      map.set(key, { key, group: group.id, row })
    }
  }
  return map
})

const openKey = ref<string | null>(null)
const childId = ref<string | null>(null)
const stateExpanded = ref(false)

/** 第二栏：行被取消勾选或移除后自动收起 */
const openEntry = computed(() => {
  const entry = openKey.value ? entries.value.get(openKey.value) : undefined
  return entry && canOpen(entry.row) ? entry : undefined
})
/** 第二栏展开的是模块组时，它所在的首页分组和组本身 */
const openGroup = computed(() => {
  const entry = openEntry.value
  return entry?.group != null && isGroupRow(entry.row)
    ? { section: entry.group, row: entry.row }
    : undefined
})
/** 第三栏：组内展开的模块 */
const openChild = computed(() =>
  openGroup.value?.row.children.find((child) => child.id === childId.value && canOpen(child)),
)
const stateEntry = computed(() => {
  const entry = openEntry.value
  if (!entry || entry.group === null || isGroupRow(entry.row) || !entry.row.states?.length) {
    return undefined
  }
  return {
    name: `state-${entry.key}`,
    group: entry.group,
    row: entry.row,
    options: entry.row.states,
  }
})
const openState = computed(() => (stateExpanded.value ? stateEntry.value : undefined))
const stateSummary = computed(() => {
  const entry = stateEntry.value
  return entry?.options.find(({ value }) => value === entry.row.state)?.label
})

const root = ref<HTMLElement | null>(null)

/** 把焦点还给某一行的箭头（按 Esc 或收起按钮收起时） */
function focusRow(key: string) {
  root.value?.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"] .chevron-button`)?.focus()
}

/** 用键盘展开时，把焦点移到新展开的一栏中：选中的选项，没有选项时是第一个可展开的行 */
function focusPanel(panel: 'detail' | 'child' | 'state') {
  void nextTick(() => {
    const element = root.value?.querySelector(`[data-panel="${panel}"]`)
    const target =
      element?.querySelector<HTMLElement>('.tile-radio:checked') ??
      element?.querySelector<HTMLElement>('.tile-radio, .chevron-button:not(:disabled)')
    target?.focus()
  })
}

function closeDetail(restoreFocus = false) {
  if (restoreFocus && openKey.value) focusRow(openKey.value)
  openKey.value = null
  childId.value = null
  stateExpanded.value = false
}

function closeChild(restoreFocus = false) {
  if (restoreFocus && childId.value) focusRow(childKey(childId.value))
  childId.value = null
}

function closeState(restoreFocus = false) {
  if (restoreFocus && stateEntry.value) focusRow(stateEntry.value.name)
  stateExpanded.value = false
}

function onOpenState(keyboard: boolean) {
  if (openState.value) return closeState()
  stateExpanded.value = true
  if (keyboard) focusPanel('state')
}

/** 点击第一栏的行：在第二栏展开，已展开时收起；点击别的行直接切换过去 */
function onOpen(key: string, keyboard: boolean) {
  if (openEntry.value?.key === key) return closeDetail()
  openKey.value = key
  childId.value = null
  stateExpanded.value = false
  if (keyboard) focusPanel('detail')
  const entry = entries.value.get(key)
  if (entry?.group != null && canOpen(entry.row)) emit('select', entry.group, entry.row.id)
}

/** 点击第二栏中组内的模块：在第三栏展开，已展开时收起 */
function onOpenChild(id: string, keyboard: boolean) {
  if (openChild.value?.id === id) return closeChild()
  childId.value = id
  if (keyboard) focusPanel('child')
  if (openGroup.value && openChild.value) emit('select', openGroup.value.section, id)
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (openState.value) closeState(true)
  else if (openChild.value) closeChild(true)
  else closeDetail(true)
}

// 有展开的栏时监听 Esc
watch(
  () => openEntry.value !== undefined,
  (opened) => {
    if (opened) document.addEventListener('keydown', onKeyDown)
    else {
      document.removeEventListener('keydown', onKeyDown)
      stateExpanded.value = false
    }
  },
)

onBeforeUnmount(() => document.removeEventListener('keydown', onKeyDown))

// ---- 拖拽排序 ----

// 用 pointer 事件实现（不用原生 HTML5 拖拽，后者在各浏览器中表现不一致）：
// 长按行进入拖动：按住不动 LONG_PRESS 毫秒后整行浮起，之后整行跟随指针，按指针位置算出放下后的位置并显示插入线；
// 长按生效前松开是普通点击（展开 / 收起），移动超过 MOVE_TOLERANCE 则放弃这次长按。
// 松开时换算成与上移下移相同的偏移量交给上层，按 Esc 或指针被系统取消时放弃。
// 首页分组的列表和组内模块的列表各是一个拖拽范围，只在同一列表内排序。

/** 首页分组的列表和组内模块的列表各自的标识 */
const homeListKey = (group: string) => `home:${group}`
const CHILD_LIST = 'children'

/** 按住多久（毫秒）进入拖动 */
const LONG_PRESS = 400
/** 长按生效前允许的手抖距离（屏幕像素），超过则不再进入拖动 */
const MOVE_TOLERANCE = 6

/** 按下行后的跟踪信息（不需要响应式） */
interface DragSession {
  list: string
  /** 列表中各行的 id，按当前顺序 */
  ids: readonly string[]
  /** 被拖动的行原来的位置 */
  from: number
  /** 列表元素，用来量各行的位置 */
  listElement: HTMLElement
  pointerId: number
  startX: number
  startY: number
  /** 指针最近的纵坐标，长按生效时用它确定位移 */
  lastY: number
  /** 长按计时器 */
  timer: ReturnType<typeof setTimeout>
  move: (id: string, offset: number) => void
}

let session: DragSession | null = null

/** 正在拖动时的显示状态：offset 为整行跟随指针的位移，to 为放下后的位置 */
const drag = ref<{
  list: string
  ids: readonly string[]
  from: number
  offset: number
  to: number
} | null>(null)

function onDragStart(
  event: PointerEvent,
  list: string,
  ids: readonly string[],
  from: number,
  move: (id: string, offset: number) => void,
) {
  const listElement = (event.target as Element).closest('ol')
  if (event.button !== 0 || !(listElement instanceof HTMLElement)) return
  // 不选中文字
  event.preventDefault()
  endDrag()
  session = {
    list,
    ids,
    from,
    listElement,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    lastY: event.clientY,
    timer: setTimeout(startDragging, LONG_PRESS),
    move,
  }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', endDrag)
  window.addEventListener('keydown', onDragKeyDown, true)
}

/** 放下后的位置：其余各行中，中线在指针上方的行数 */
function dropIndex(current: DragSession, clientY: number) {
  return [...current.listElement.children].filter((row, index) => {
    if (index === current.from) return false
    const rect = row.getBoundingClientRect()
    return rect.top + rect.height / 2 < clientY
  }).length
}

/** 长按生效：整行浮起，进入拖动 */
function startDragging() {
  const current = session
  if (!current) return
  const { list, ids, from } = current
  drag.value = { list, ids, from, offset: current.lastY - current.startY, to: from }
}

function onPointerMove(event: PointerEvent) {
  const current = session
  if (!current || event.pointerId !== current.pointerId) return
  current.lastY = event.clientY
  if (!drag.value) {
    // 长按生效前移动了：不是长按，放弃跟踪，松开后照常算点击
    const moved = Math.hypot(event.clientX - current.startX, event.clientY - current.startY)
    if (moved > MOVE_TOLERANCE) endDrag()
    return
  }
  drag.value = {
    ...drag.value,
    offset: event.clientY - current.startY,
    to: dropIndex(current, event.clientY),
  }
}

function onPointerUp(event: PointerEvent) {
  const current = session
  if (!current || event.pointerId !== current.pointerId) return
  const state = drag.value
  endDrag()
  if (!state) return
  // 进入过拖动：松开后浏览器还会在行上触发一次 click，拦掉它，免得把行展开或收起
  suppressNextClick()
  const offset = state.to - state.from
  if (offset) current.move(current.ids[current.from]!, offset)
}

/** Esc：放弃这次拖动；已经在拖动时不让它再收起面板 */
function onDragKeyDown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (drag.value) event.stopPropagation()
  endDrag()
}

function endDrag() {
  if (session) clearTimeout(session.timer)
  session = null
  drag.value = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', endDrag)
  window.removeEventListener('keydown', onDragKeyDown, true)
}

function suppressNextClick() {
  const stop = (event: MouseEvent) => {
    event.stopPropagation()
    event.preventDefault()
  }
  window.addEventListener('click', stop, { capture: true, once: true })
  setTimeout(() => window.removeEventListener('click', stop, true))
}

onBeforeUnmount(endDrag)

/** 某一行正在被拖动时的位移；不是被拖动的行返回 undefined */
const dragOffset = (list: string, id: string) => {
  const state = drag.value
  return state?.list === list && state.ids[state.from] === id ? state.offset : undefined
}

/** 某一行的插入线：放下后会排在它前面 / 后面时显示，位置不变时不显示 */
const dropPosition = (list: string, id: string): DropPosition | undefined => {
  const state = drag.value
  if (!state || state.list !== list || state.to === state.from || state.ids[state.to] !== id) {
    return undefined
  }
  return state.to < state.from ? 'before' : 'after'
}

const moveHome = (group: string) => (id: string, offset: number) => emit('move', group, id, offset)

// ---- 缩略图 ----

/** 展开的栏中每个样式选项一张缩略图；格子的 name 与下方模板中 PageLayoutOptions 的 name 一致 */
const previews = computed<LayoutPreview[]>(() => {
  const list: LayoutPreview[] = []
  const add = (name: string, group: string | null, row: HomeRow) => {
    for (const { value } of row.variants ?? []) {
      list.push({ target: previewSelector(name, value), group, id: row.id, variant: value })
    }
  }
  for (const row of props.page.inline) add(`inline-${row.id}`, null, row)
  const entry = openEntry.value
  if (entry) add(`detail-${entry.key}`, entry.group, entry.row)
  if (openGroup.value && openChild.value) {
    add(`child-${openChild.value.id}`, openGroup.value.section, openChild.value)
  }
  const stateEntry = openState.value
  if (stateEntry) {
    const { name, group, row, options } = stateEntry
    for (const { value } of options) {
      list.push({
        target: previewSelector(name, value),
        group,
        id: row.id,
        variant: row.variant,
        state: value,
      })
    }
  }
  return list
})

/** 内容不变时不重复通知（行的数据每次修改都会重新生成） */
const previewsKey = computed(() => JSON.stringify(previews.value))

// 等格子渲染到页面上之后再通知，页面的 Teleport 才找得到目标；组件卸载时清空
watch(previewsKey, () => emit('previews', previews.value), { flush: 'post' })
onBeforeUnmount(() => emit('previews', []))

function onDetailVariant(variant: number) {
  const entry = openEntry.value
  if (!entry) return
  if (entry.group === null) emit('layout-variant', entry.row.id, variant)
  else emit('home-variant', entry.group, entry.row.id, variant)
}

function onDetailLayout(layout: string) {
  const entry = openEntry.value
  if (!entry) return
  if (entry.group === null) emit('layout-layout', entry.row.id, layout)
  else emit('home-layout', entry.group, entry.row.id, layout)
}

function onStateSelect(state: string) {
  const entry = openState.value
  if (entry) emit('home-state', entry.group, entry.row.id, state)
}

/** 宽度只有公共部件有 */
function onDetailWidth(width: number) {
  const entry = openEntry.value
  if (entry?.group === null) emit('layout-width', entry.row.id, width)
}

// 组内的模块：事件带上组所在的首页分组
function onChildToggle(id: string, enabled: boolean) {
  if (openGroup.value) emit('toggle', openGroup.value.section, id, enabled)
}

function onChildMove(id: string, offset: number) {
  if (openGroup.value) emit('move', openGroup.value.section, id, offset)
}

function onChildVariant(variant: number) {
  if (openGroup.value && openChild.value) {
    emit('home-variant', openGroup.value.section, openChild.value.id, variant)
  }
}

function onChildLayout(layout: string) {
  if (openGroup.value && openChild.value) {
    emit('home-layout', openGroup.value.section, openChild.value.id, layout)
  }
}
</script>

<template>
  <div ref="root" class="layout-editor">
    <!-- 第一栏：公共部件和当前场景的页面配置 -->
    <section class="panel panel-list">
      <h2 class="title">{{ t('shell.pageLayout') }}</h2>

      <h3 class="section-title">{{ t('shell.layoutSection') }}</h3>
      <ul class="rows">
        <PageLayoutRow
          v-for="row in layout"
          :key="row.id"
          :data-key="layoutKey(row.id)"
          :title="row.title"
          :summary="rowSummary(row)"
          :expandable="expandable(row)"
          :can-open="canOpen(row)"
          :open="openEntry?.key === layoutKey(row.id)"
          @open="onOpen(layoutKey(row.id), $event)"
        />
      </ul>

      <h3 class="section-title">{{ page.title }}</h3>
      <!-- 直接显示选项的部件（如抽屉）：缩略图格子的 name 与上面 previews 中的 inline-<id> 一致 -->
      <PageLayoutOptions
        v-for="row in page.inline"
        :key="row.id"
        embedded
        :title="row.title"
        :name="`inline-${row.id}`"
        :variant="row.variant"
        :variants="row.variants"
        :layout="row.layout"
        :layouts="row.layouts"
        :width="row.width"
        :width-range="row.widthRange"
        :format-width="formatWidth"
        @variant="emit('layout-variant', row.id, $event)"
        @layout="emit('layout-layout', row.id, $event)"
        @width="emit('layout-width', row.id, $event)"
      />
      <ul v-if="page.slots.length" class="rows">
        <PageLayoutRow
          v-for="row in page.slots"
          :key="row.id"
          :data-key="layoutKey(row.id)"
          :title="row.title"
          :summary="rowSummary(row)"
          :expandable="expandable(row)"
          :can-open="canOpen(row)"
          :open="openEntry?.key === layoutKey(row.id)"
          @open="onOpen(layoutKey(row.id), $event)"
        />
      </ul>
      <template v-for="group in homeGroups" :key="group.id">
        <h4 class="group-title">{{ group.title }}</h4>
        <ol class="rows">
          <PageLayoutRow
            v-for="(row, index) in group.rows"
            :key="row.id"
            :data-key="homeKey(group.id, row.id)"
            :title="row.title"
            :summary="rowSummary(row)"
            :enabled="row.enabled"
            :index="index"
            :count="group.rows.length"
            :group="isGroupRow(row)"
            :expandable="expandable(row)"
            :can-open="canOpen(row)"
            :open="openEntry?.key === homeKey(group.id, row.id)"
            :drag-offset="dragOffset(homeListKey(group.id), row.id)"
            :drop-position="dropPosition(homeListKey(group.id), row.id)"
            @open="onOpen(homeKey(group.id, row.id), $event)"
            @toggle="emit('toggle', group.id, row.id, $event)"
            @move="emit('move', group.id, row.id, $event)"
            @drag-start="
              onDragStart(
                $event,
                homeListKey(group.id),
                group.rows.map((item) => item.id),
                index,
                moveHome(group.id),
              )
            "
          />
        </ol>
      </template>
      <p v-if="!page.slots.length && !homeGroups.length" class="empty">{{ page.empty }}</p>
    </section>

    <!-- 第二栏：第一栏展开项的选项；模块组再列出组内的模块 -->
    <Transition name="panel">
      <PageLayoutOptions
        v-if="openEntry"
        class="panel-detail"
        data-panel="detail"
        :title="openEntry.row.title"
        :name="`detail-${openEntry.key}`"
        :variant="openEntry.row.variant"
        :variants="openEntry.row.variants"
        :layout="layoutOf(openEntry.row)"
        :layouts="layoutsOf(openEntry.row)"
        :width="widthOf(openEntry.row)"
        :width-range="widthRangeOf(openEntry.row)"
        :format-width="formatWidth"
        @variant="onDetailVariant"
        @layout="onDetailLayout"
        @width="onDetailWidth"
        @close="closeDetail(true)"
      >
        <template v-if="openGroup">
          <h4 class="group-title">{{ t('shell.groupModules') }}</h4>
          <ol class="rows">
            <PageLayoutRow
              v-for="(child, index) in openGroup.row.children"
              :key="child.id"
              :data-key="childKey(child.id)"
              :title="child.title"
              :summary="rowSummary(child)"
              :enabled="child.enabled"
              :index="index"
              :count="openGroup.row.children.length"
              :expandable="expandable(child)"
              :can-open="canOpen(child)"
              :open="openChild?.id === child.id"
              :drag-offset="dragOffset(CHILD_LIST, child.id)"
              :drop-position="dropPosition(CHILD_LIST, child.id)"
              @open="onOpenChild(child.id, $event)"
              @toggle="onChildToggle(child.id, $event)"
              @move="onChildMove(child.id, $event)"
              @drag-start="
                onDragStart(
                  $event,
                  CHILD_LIST,
                  openGroup.row.children.map((item) => item.id),
                  index,
                  onChildMove,
                )
              "
            />
          </ol>
        </template>
        <ul v-else-if="stateEntry" class="rows">
          <PageLayoutRow
            :data-key="stateEntry.name"
            :title="t('shell.widgetState')"
            :summary="stateSummary"
            :open="!!openState"
            expandable
            can-open
            @open="onOpenState"
          />
        </ul>
      </PageLayoutOptions>
    </Transition>

    <!-- 第三栏：组内模块的选项，或当前部件的可选展示状态 -->
    <Transition name="panel">
      <PageLayoutOptions
        v-if="openChild"
        class="panel-child"
        data-panel="child"
        :title="openChild.title"
        :name="`child-${openChild.id}`"
        :variant="openChild.variant"
        :variants="openChild.variants"
        :layout="openChild.layout"
        :layouts="openChild.layouts"
        @variant="onChildVariant"
        @layout="onChildLayout"
        @close="closeChild(true)"
      />
      <PageLayoutOptions
        v-else-if="openState"
        class="panel-child"
        data-panel="state"
        :title="t('shell.widgetState')"
        :name="openState.name"
        :state="openState.row.state"
        :states="openState.options"
        @state="onStateSelect"
        @close="closeState(true)"
      />
    </Transition>
  </div>
</template>

<style scoped lang="less">
/* 三栏宽度相同，高度撑满上层容器（与屏幕同高）；右边的栏收起时位置留空，其余栏宽度不变 */
.layout-editor {
  display: grid;
  /* 每栏宽度固定（与右侧面板的栏一样最宽 240，不随屏幕缩放），不随内容变化：切换场景（如抽屉配置）时栏宽不变；
     屏幕窄时各栏一起变窄。三栏贴住屏幕左侧 */
  /* prettier-ignore */
  grid-template-columns: repeat(3, minmax(0, 240PX));
  justify-content: start;
  grid-template-rows: minmax(0, 1fr);
  gap: 8px;
  height: 100%;
  min-width: 0;
}

/* 第一栏：卡片，内容超出时在栏内滚动（第二、三栏的卡片样式在 PageLayoutOptions 中） */
.panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
  overflow: hidden auto;
  padding: 8px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
}

.panel-detail {
  grid-column: 2;
}

.panel-child {
  grid-column: 3;
}

.panel-enter-active,
.panel-leave-active {
  transition:
    opacity 0.15s,
    transform 0.15s;
}

.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateX(-8px);
}

.title {
  margin: 0 0 2px;
  font-size: 11px;
  font-weight: normal;
  color: var(--ep-color-text-weak);
}

.section-title {
  margin: 4px 0 0;
  font-size: 12px;
  font-weight: 600;
}

.group-title {
  margin: 2px 0 -4px;
  font-size: 11px;
  font-weight: normal;
  color: var(--ep-color-text-weak);
}

.rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty {
  margin: 0;
  font-size: 12px;
  color: var(--ep-color-text-weak);
}
</style>
