<script setup lang="ts">
import type { DrawerActivityGridEmits, DrawerActivityGridProps } from './types'

/**
 * 抽屉活动入口 · 样式 2（金辉绿 Figma：侧边栏的活动区）。
 * 上下各一条分隔线；前两个入口一行两个，其余一行三个；直角按钮，左边图标、右边名称，名称过长时截断。
 */
defineProps<DrawerActivityGridProps>()
const emit = defineEmits<DrawerActivityGridEmits>()
</script>

<template>
  <ul class="drawer-activity-grid">
    <li v-for="entry in entries" :key="entry.key" class="item">
      <button type="button" class="entry" @click="emit('select', entry.key)">
        <img class="icon" :src="entry.icon" alt="" />
        <span class="label">{{ entry.label }}</span>
      </button>
    </li>
  </ul>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 6 列网格：前两个入口各占 3 列（一行两个），其余各占 2 列（一行三个）；第一行与下面相隔 12，其余行相隔 6 */
.drawer-activity-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
  margin: 9px 12px 0;
  padding: 20px 0;
  border-top: 1px solid var(--ep-color-border-default);
  border-bottom: 1px solid var(--ep-color-border-default);
  list-style: none;
}

.item {
  grid-column: span 2;

  &:nth-child(-n + 2) {
    grid-column: span 3;
    margin-bottom: 6px;
  }
}

.entry {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 42px;
  margin: 0;
  padding: 0 10px;
  border: 0;
  background: var(--ep-color-background-fill-surface-raised-l2);
  color: var(--ep-color-text-default);
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}

.icon {
  flex: none;
  width: 24px;
  height: 24px;
}

.label {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
