<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/**
 * 页面布局面板：切换公共部件（如底部导航）的样式；首页模块可勾选是否显示、切换样式、调整顺序。
 * 公共部件折叠显示，展开后平铺样式选项；首页模块勾选后展开样式选项，取消勾选则折叠并且不在首页显示。
 * 位于应用外壳（.page 之外），面板本身使用 --app-shell-* 变量。所有修改都通过事件交给上层。
 */
interface LayoutRow {
  /** 公共部件为配置中的位置名（如 tabBar），首页模块为模块 id */
  id: string
  title: string
  variant: number
  variants: ReadonlyArray<{ value: number; label: string }>
  /** 首页模块是否显示 */
  enabled?: boolean
}

defineProps<{
  layout: readonly LayoutRow[]
  home: readonly LayoutRow[]
}>()

const emit = defineEmits<{
  'layout-variant': [slot: string, variant: number]
  'home-variant': [id: string, variant: number]
  move: [id: string, offset: number]
  toggle: [id: string, enabled: boolean]
}>()

const { t } = useI18n()

const currentLabel = (row: LayoutRow) =>
  row.variants.find((variant) => variant.value === row.variant)?.label ?? ''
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
    <ol v-if="home.length" class="rows">
      <li
        v-for="(row, index) in home"
        :key="row.id"
        class="collapse"
        :class="{ 'is-off': !row.enabled }"
      >
        <div class="collapse-header">
          <label class="check">
            <input
              class="checkbox"
              type="checkbox"
              :checked="row.enabled"
              @change="emit('toggle', row.id, ($event.target as HTMLInputElement).checked)"
            />
            <span class="index">{{ index + 1 }}</span>
            <span class="name row-title">{{ row.title }}</span>
          </label>
          <span v-if="row.enabled" class="collapse-value">{{ currentLabel(row) }}</span>
          <div class="actions">
            <button
              type="button"
              class="icon-button"
              :title="t('shell.moveUp')"
              :aria-label="t('shell.moveUp')"
              :disabled="index === 0"
              @click="emit('move', row.id, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              class="icon-button"
              :title="t('shell.moveDown')"
              :aria-label="t('shell.moveDown')"
              :disabled="index === home.length - 1"
              @click="emit('move', row.id, 1)"
            >
              ↓
            </button>
          </div>
        </div>
        <div v-if="row.enabled" class="tiles" role="radiogroup" :aria-label="row.title">
          <label
            v-for="variant in row.variants"
            :key="variant.value"
            class="tile"
            :class="{ 'is-selected': row.variant === variant.value }"
          >
            <input
              class="tile-radio"
              type="radio"
              :name="`home-${row.id}`"
              :value="variant.value"
              :checked="row.variant === variant.value"
              @change="emit('home-variant', row.id, variant.value)"
            />
            <span class="tile-label">{{ variant.label }}</span>
          </label>
        </div>
      </li>
    </ol>
    <p v-else class="empty">{{ t('shell.homeEmpty') }}</p>
  </section>
</template>

<style scoped>
.layout-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--app-shell-border);
  border-radius: 12px;
  background: var(--app-shell-surface);
  color: var(--app-shell-text);
}

.title {
  margin: 0 0 2px;
  font-size: 12px;
  font-weight: normal;
  color: var(--app-shell-text-weak);
}

.section-title {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 600;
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
  border: 1px solid var(--app-shell-border);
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
  outline: 2px solid var(--app-shell-text-weak);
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
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--app-shell-text-weak);
}

.chevron {
  flex: none;
  width: 7px;
  height: 7px;
  margin: 0 2px 3px;
  border-right: 1.5px solid var(--app-shell-text-weak);
  border-bottom: 1.5px solid var(--app-shell-text-weak);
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

.tile {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 3px 6px;
  border: 1px solid var(--app-shell-border);
  border-radius: 5px;
  font-size: 12px;
  text-align: center;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s;
}

.tile:hover {
  border-color: var(--app-shell-text-weak);
}

.tile.is-selected {
  border-color: var(--app-shell-text);
  background: var(--app-shell-background);
  font-weight: 600;
}

.tile:has(.tile-radio:focus-visible) {
  outline: 2px solid var(--app-shell-text-weak);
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
  accent-color: var(--app-shell-text);
}

/* 未勾选：整项变暗；悬停或聚焦时稍微提亮，提示仍可操作 */
.collapse.is-off {
  background: var(--app-shell-background);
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
  font-size: 11px;
  text-align: center;
  color: var(--app-shell-text-weak);
}

.name {
  flex: 1 1 auto;
  min-width: 0;
}

.row-title {
  overflow: hidden;
  font-size: 13px;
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
  border: 1px solid var(--app-shell-border);
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s;
}

.icon-button:hover:not(:disabled) {
  border-color: var(--app-shell-text-weak);
}

.icon-button:disabled {
  opacity: 0.35;
  cursor: default;
}

.empty {
  margin: 0;
  font-size: 13px;
  color: var(--app-shell-text-weak);
}
</style>
