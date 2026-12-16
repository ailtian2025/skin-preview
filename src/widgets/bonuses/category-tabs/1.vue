<script setup lang="ts">
import type { CategoryTabsEmits, CategoryTabsProps } from './types'

/**
 * 优惠页分类标签 · 样式 1（Figma：活动页顶部的「tab 标签 大」一排）。
 * 一排文字标签，选中的加粗并带下划线；标签多时可以横向滑动。
 */
defineProps<CategoryTabsProps>()
const emit = defineEmits<CategoryTabsEmits>()
</script>

<template>
  <div class="category-tabs" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      type="button"
      role="tab"
      class="tab"
      :class="{ 'is-active': tab.key === active }"
      :aria-selected="tab.key === active"
      @click="emit('select', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.category-tabs {
  display: flex;
  align-items: flex-end;
  height: 48px;
  padding: 0 15px;
  overflow-x: auto;
  border-bottom: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-surface-lowered);
  scrollbar-width: none;
  -webkit-tap-highlight-color: transparent;

  &::-webkit-scrollbar {
    display: none;
  }
}

/* 下划线压在底边线上 */
.tab {
  flex: none;
  height: 42px;
  margin: 0 0 -1px;
  padding: 0 14px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: var(--ep-border-radius-s) var(--ep-border-radius-s) 0 0;
  background: none;
  color: var(--ep-color-text-weaker);
  font: inherit;
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;

  &.is-active {
    border-bottom-color: var(--ep-color-border-selected);
    color: var(--ep-color-text-selected);
    font-weight: var(--ep-font-weight-bold);
  }

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}
</style>
