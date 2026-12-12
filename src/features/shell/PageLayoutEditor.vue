<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import PageLayoutRow from '@/features/shell/PageLayoutRow.vue'
import PageLayoutOptions from '@/features/shell/PageLayoutOptions.vue'

/**
 * 页面布局面板：切换公共部件（如底部导航）的样式；首页模块可勾选是否显示、切换样式、调整顺序。
 * 面板分三栏，宽度相同、与屏幕同高、各自滚动，逐级向右展开：
 * - 第一栏：公共部件和首页模块（按顶部区、内容模块分组）的列表，每项一行；
 * - 第二栏：点击第一栏的行后展开它的选项（样式，有多种布局时再列出布局）；模块组展开的是外框样式和组内的模块列表；
 * - 第三栏：点击第二栏中组内的模块后展开它的选项。
 * 每栏同时只展开一项，再次点击该行、点栏右上角的收起按钮或按 Esc（先收最右边一栏）收起。未勾选的模块不能展开。
 * 首页模块只能在所在分组内调整顺序，组内的模块只能在组内调整顺序。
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

interface HomeGroup {
  /** 分组标识，原样随事件抛出（如 header、modules） */
  id: string
  title: string
  rows: readonly HomeRow[]
}

/** 第二栏展开的一项：group 为首页分组 id，公共部件为 null */
interface OpenEntry {
  key: string
  group: string | null
  row: HomeRow
}

const props = defineProps<{
  layout: readonly LayoutRow[]
  home: readonly HomeGroup[]
}>()

const emit = defineEmits<{
  'layout-variant': [slot: string, variant: number]
  'home-variant': [group: string, id: string, variant: number]
  'home-layout': [group: string, id: string, layout: string]
  move: [group: string, id: string, offset: number]
  toggle: [group: string, id: string, enabled: boolean]
}>()

const { t } = useI18n()

const isGroupRow = (row: HomeRow): row is GroupRow => 'children' in row

const currentLabel = (row: Pick<GroupRow, 'variant' | 'variants'>) =>
  row.variants?.find((variant) => variant.value === row.variant)?.label ?? ''

const layoutsOf = (row: HomeRow) => (isGroupRow(row) ? [] : (row.layouts ?? []))
const layoutOf = (row: HomeRow) => (isGroupRow(row) ? undefined : row.layout)

/** 行右侧的摘要：当前样式，有多种布局时再加上当前布局 */
const summaryLabel = (row: HomeRow) =>
  [currentLabel(row), layoutsOf(row).find((layout) => layout.value === layoutOf(row))?.label]
    .filter(Boolean)
    .join(' · ')

/** 有可以展开的内容：有样式 / 布局选项，或者是模块组（展开后列出组内的模块） */
const expandable = (row: HomeRow) =>
  !!row.variants?.length || layoutsOf(row).length > 0 || isGroupRow(row)
/** 首页模块勾选后才能展开；公共部件没有 enabled，总是可以展开 */
const canOpen = (row: HomeRow) => row.enabled !== false && expandable(row)
/** 摘要只在能展开时显示，未勾选的模块不显示 */
const rowSummary = (row: HomeRow) => (canOpen(row) ? summaryLabel(row) : '')

const homeGroups = computed(() => props.home.filter((group) => group.rows.length))

// ---- 逐级展开 ----

const layoutKey = (id: string) => `layout:${id}`
const homeKey = (group: string, id: string) => `home:${group}:${id}`
const childKey = (id: string) => `child:${id}`

/** 第一栏所有的行，按 key 查找；数据更新后展开的栏随之更新 */
const entries = computed(() => {
  const map = new Map<string, OpenEntry>()
  for (const row of props.layout) {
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

const root = ref<HTMLElement | null>(null)

/** 把焦点还给某一行的箭头（按 Esc 或收起按钮收起时） */
function focusRow(key: string) {
  root.value?.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"] .chevron-button`)?.focus()
}

/** 用键盘展开时，把焦点移到新展开的一栏中：选中的选项，没有选项时是第一个可展开的行 */
function focusPanel(panel: 'detail' | 'child') {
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
}

function closeChild(restoreFocus = false) {
  if (restoreFocus && childId.value) focusRow(childKey(childId.value))
  childId.value = null
}

/** 点击第一栏的行：在第二栏展开，已展开时收起；点击别的行直接切换过去 */
function onOpen(key: string, keyboard: boolean) {
  if (openEntry.value?.key === key) return closeDetail()
  openKey.value = key
  childId.value = null
  if (keyboard) focusPanel('detail')
}

/** 点击第二栏中组内的模块：在第三栏展开，已展开时收起 */
function onOpenChild(id: string, keyboard: boolean) {
  if (openChild.value?.id === id) return closeChild()
  childId.value = id
  if (keyboard) focusPanel('child')
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (openChild.value) closeChild(true)
  else closeDetail(true)
}

// 有展开的栏时监听 Esc
watch(
  () => openEntry.value !== undefined,
  (opened) => {
    if (opened) document.addEventListener('keydown', onKeyDown)
    else document.removeEventListener('keydown', onKeyDown)
  },
)

onBeforeUnmount(() => document.removeEventListener('keydown', onKeyDown))

function onDetailVariant(variant: number) {
  const entry = openEntry.value
  if (!entry) return
  if (entry.group === null) emit('layout-variant', entry.row.id, variant)
  else emit('home-variant', entry.group, entry.row.id, variant)
}

function onDetailLayout(layout: string) {
  const entry = openEntry.value
  if (entry?.group != null) emit('home-layout', entry.group, entry.row.id, layout)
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
    <!-- 第一栏：公共部件和首页模块 -->
    <section class="panel panel-list">
      <h2 class="title">{{ t('shell.pageLayout') }}</h2>

      <h3 class="section-title">{{ t('shell.layoutSection') }}</h3>
      <ul class="rows">
        <PageLayoutRow
          v-for="row in layout"
          :key="row.id"
          :data-key="layoutKey(row.id)"
          :title="row.title"
          :summary="currentLabel(row)"
          :expandable="expandable(row)"
          :can-open="canOpen(row)"
          :open="openEntry?.key === layoutKey(row.id)"
          @open="onOpen(layoutKey(row.id), $event)"
        />
      </ul>

      <h3 class="section-title">{{ t('shell.homeSection') }}</h3>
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
            @open="onOpen(homeKey(group.id, row.id), $event)"
            @toggle="emit('toggle', group.id, row.id, $event)"
            @move="emit('move', group.id, row.id, $event)"
          />
        </ol>
      </template>
      <p v-if="!homeGroups.length" class="empty">{{ t('shell.homeEmpty') }}</p>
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
        @variant="onDetailVariant"
        @layout="onDetailLayout"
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
              @open="onOpenChild(child.id, $event)"
              @toggle="onChildToggle(child.id, $event)"
              @move="onChildMove(child.id, $event)"
            />
          </ol>
        </template>
      </PageLayoutOptions>
    </Transition>

    <!-- 第三栏：组内展开的模块的选项 -->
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
    </Transition>
  </div>
</template>

<style scoped lang="less">
/* 三栏宽度相同，高度撑满上层容器（与屏幕同高）；右边的栏收起时位置留空，其余栏宽度不变 */
.layout-editor {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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
