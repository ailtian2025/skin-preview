<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * 页面布局面板：切换公共部件（如底部导航）的样式；首页模块可勾选是否显示、切换样式、调整顺序。
 * 公共部件折叠显示，展开后平铺样式选项；首页模块勾选后展开样式选项，取消勾选则折叠并且不在首页显示。
 * 首页模块按分组（如顶部区、内容模块）显示，只能在组内调整顺序。
 * 部件有多种布局（如热门厂商的滑动 / 平铺）时，样式选项下面再列出布局选项。
 * 模块组（如热门游戏）显示为一行，可整体勾选、移动、切换外框样式；组内的模块缩进列在它下面，只在组内移动，取消勾选整组时收起。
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

/** 面板中的一行：首页模块或模块组按显示顺序展开成平铺的列表，组内的模块标记为 nested */
interface HomeEntry {
  row: HomeRow
  /** 在所在列表（分组或模块组）中的位置，用于编号和判断能否上移下移 */
  index: number
  count: number
  nested: boolean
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

const isGroupRow = (row: HomeRow): row is GroupRow => 'children' in row

const toEntries = (rows: readonly HomeRow[], nested = false): HomeEntry[] =>
  rows.flatMap((row, index) => [
    { row, index, count: rows.length, nested },
    // 取消勾选的模块组收起组内的模块
    ...(isGroupRow(row) && row.enabled ? toEntries(row.children, true) : []),
  ])

const homeGroups = computed(() =>
  props.home
    .filter((group) => group.rows.length)
    .map((group) => ({ ...group, entries: toEntries(group.rows) })),
)

const { t } = useI18n()

const currentLabel = (row: Pick<GroupRow, 'variant' | 'variants'>) =>
  row.variants?.find((variant) => variant.value === row.variant)?.label ?? ''

const layoutsOf = (row: HomeRow) => (isGroupRow(row) ? [] : (row.layouts ?? []))
const layoutOf = (row: HomeRow) => (isGroupRow(row) ? undefined : row.layout)

/** 行右侧的摘要：当前样式，有多种布局时再加上当前布局 */
const summaryLabel = (row: HomeRow) =>
  [currentLabel(row), layoutsOf(row).find((layout) => layout.value === layoutOf(row))?.label]
    .filter(Boolean)
    .join(' · ')

const showOptions = (row: HomeRow) =>
  row.enabled && (!!row.variants?.length || layoutsOf(row).length > 0)
</script>

<template>
  <section class="layout-editor">
    <h2 class="title">{{ t('shell.pageLayout') }}</h2>

    <h3 class="section-title">{{ t('shell.layoutSection') }}</h3>
    <ul class="rows">
      <li v-for="row in layout" :key="row.id">
        <details class="collapse">
          <summary class="collapse-header">
            <span class="row-title">{{ row.title }}</span>
            <span class="collapse-value">{{ currentLabel(row) }}</span>
            <span class="chevron" aria-hidden="true" />
          </summary>
          <div class="tiles" role="radiogroup" :aria-label="row.title">
            <label
              v-for="variant in row.variants"
              :key="variant.value"
              class="tile"
              :class="{ 'is-selected': row.variant === variant.value }"
            >
              <input
                class="tile-radio"
                type="radio"
                :name="`layout-${row.id}`"
                :value="variant.value"
                :checked="row.variant === variant.value"
                @change="emit('layout-variant', row.id, variant.value)"
              />
              <span class="tile-label">{{ variant.label }}</span>
            </label>
          </div>
        </details>
      </li>
    </ul>

    <h3 class="section-title">{{ t('shell.homeSection') }}</h3>
    <template v-for="group in homeGroups" :key="group.id">
      <h4 class="group-title">{{ group.title }}</h4>
      <ol class="rows">
        <li
          v-for="{ row, index, count, nested } in group.entries"
          :key="row.id"
          class="collapse"
          :class="{ 'is-off': !row.enabled, 'is-group': isGroupRow(row), 'is-nested': nested }"
        >
          <div class="collapse-header">
            <label class="check">
              <input
                class="checkbox"
                type="checkbox"
                :checked="row.enabled"
                @change="
                  emit('toggle', group.id, row.id, ($event.target as HTMLInputElement).checked)
                "
              />
              <span class="index">{{ index + 1 }}</span>
              <span class="name row-title">{{ row.title }}</span>
            </label>
            <span v-if="showOptions(row)" class="collapse-value">
              {{ summaryLabel(row) }}
            </span>
            <div class="actions">
              <button
                type="button"
                class="icon-button"
                :title="t('shell.moveUp')"
                :aria-label="t('shell.moveUp')"
                :disabled="index === 0"
                @click="emit('move', group.id, row.id, -1)"
              >
                ↑
              </button>
              <button
                type="button"
                class="icon-button"
                :title="t('shell.moveDown')"
                :aria-label="t('shell.moveDown')"
                :disabled="index === count - 1"
                @click="emit('move', group.id, row.id, 1)"
              >
                ↓
              </button>
            </div>
          </div>
          <template v-if="row.enabled">
            <div
              v-if="row.variants?.length"
              class="tiles"
              role="radiogroup"
              :aria-label="`${row.title} · ${t('shell.variant')}`"
            >
              <span v-if="layoutsOf(row).length" class="tiles-caption">
                {{ t('shell.variant') }}
              </span>
              <label
                v-for="variant in row.variants"
                :key="variant.value"
                class="tile"
                :class="{ 'is-selected': row.variant === variant.value }"
              >
                <input
                  class="tile-radio"
                  type="radio"
                  :name="`home-${group.id}-${row.id}`"
                  :value="variant.value"
                  :checked="row.variant === variant.value"
                  @change="emit('home-variant', group.id, row.id, variant.value)"
                />
                <span class="tile-label">{{ variant.label }}</span>
              </label>
            </div>
            <div
              v-if="layoutsOf(row).length"
              class="tiles"
              role="radiogroup"
              :aria-label="`${row.title} · ${t('shell.widgetLayout')}`"
            >
              <span class="tiles-caption">{{ t('shell.widgetLayout') }}</span>
              <label
                v-for="layout in layoutsOf(row)"
                :key="layout.value"
                class="tile"
                :class="{ 'is-selected': layoutOf(row) === layout.value }"
              >
                <input
                  class="tile-radio"
                  type="radio"
                  :name="`home-${group.id}-${row.id}-layout`"
                  :value="layout.value"
                  :checked="layoutOf(row) === layout.value"
                  @change="emit('home-layout', group.id, row.id, layout.value)"
                />
                <span class="tile-label">{{ layout.label }}</span>
              </label>
            </div>
          </template>
        </li>
      </ol>
    </template>
    <p v-if="!homeGroups.length" class="empty">{{ t('shell.homeEmpty') }}</p>
  </section>
</template>

<style scoped>
.layout-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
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
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 公共部件：折叠项，展开后平铺样式选项 */
.collapse {
  border: 1px solid var(--ep-color-border-default);
  border-radius: 8px;
}

.collapse-header {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 6px 8px;
  list-style: none;
  user-select: none;
}

summary.collapse-header {
  cursor: pointer;
}

.collapse-header::-webkit-details-marker {
  display: none;
}

.collapse-header:focus-visible {
  outline: 2px solid var(--ep-color-text-weak);
  outline-offset: 2px;
  border-radius: 8px;
}

.collapse-header .row-title {
  flex: 1 1 auto;
  min-width: 0;
}

.collapse-value {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ep-color-text-weak);
}

.chevron {
  flex: none;
  width: 7px;
  height: 7px;
  margin: 0 2px 3px;
  border-right: 1.5px solid var(--ep-color-text-weak);
  border-bottom: 1.5px solid var(--ep-color-text-weak);
  transform: rotate(45deg);
  transition: transform 0.2s;
}

.collapse[open] .chevron {
  margin-bottom: -3px;
  transform: rotate(-135deg);
}

.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 4px;
  padding: 0 8px 6px;
}

/* 部件有多种布局时，样式和布局两组选项各占一行，行首标注是哪一组 */
.tiles-caption {
  grid-column: 1 / -1;
  font-size: 10px;
  color: var(--ep-color-text-weak);
}

.tile {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 3px 6px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 5px;
  font-size: 11px;
  text-align: center;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s,
    color 0.2s;
}

.tile:hover {
  border-color: var(--ep-color-text-weak);
}

/* 选中：副色系整块填充，与右侧面板的选中色一致（外壳选中态约定见 AGENTS.md「主题作用范围」） */
.tile.is-selected {
  border-color: var(--ep-secondary-secondary-500);
  background: var(--ep-secondary-secondary-500);
  color: var(--ep-color-text-inverse);
  font-weight: 600;
}

.tile:has(.tile-radio:focus-visible) {
  outline: 2px solid var(--ep-color-text-weak);
  outline-offset: 2px;
}

/* 单选框只用于键盘和读屏，视觉上由整块表示选中 */
.tile-radio {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.tile-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 首页模块：勾选后展开样式选项，未勾选时灰显 */
.check {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  cursor: pointer;
}

.checkbox {
  flex: none;
  margin: 0;
  accent-color: var(--ep-color-text-default);
}

/* 模块组：组名加粗；组内的模块缩进，左侧竖线表示归属 */
.collapse.is-group .row-title {
  font-weight: 600;
}

.collapse.is-nested {
  margin-left: 14px;
  border-left-width: 3px;
}

/* 未勾选：整项变暗；悬停或聚焦时稍微提亮，提示仍可操作 */
.collapse.is-off {
  background: var(--ep-color-background-fill-surface-lowered);
  opacity: 0.5;
  transition: opacity 0.2s;
}

.collapse.is-off:hover,
.collapse.is-off:focus-within {
  opacity: 0.8;
}

.index {
  flex: none;
  width: 14px;
  font-size: 10px;
  text-align: center;
  color: var(--ep-color-text-weak);
}

.name {
  flex: 1 1 auto;
  min-width: 0;
}

.row-title {
  overflow: hidden;
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.actions {
  display: flex;
  flex: none;
  gap: 2px;
}

.icon-button {
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s;
}

.icon-button:hover:not(:disabled) {
  border-color: var(--ep-color-text-weak);
}

.icon-button:disabled {
  opacity: 0.35;
  cursor: default;
}

.empty {
  margin: 0;
  font-size: 12px;
  color: var(--ep-color-text-weak);
}
</style>
