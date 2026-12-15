<script setup lang="ts">
import type { DrawerActivityGridEmits, DrawerActivityGridProps } from './types'

/**
 * 抽屉活动入口 · 样式 1（Figma：侧边栏「活动」）。
 * 两列等宽的小按钮，左边图标、右边名称，名称过长时截断。
 */
defineProps<DrawerActivityGridProps>()
const emit = defineEmits<DrawerActivityGridEmits>()
</script>

<template>
  <ul class="drawer-activity-grid">
    <li v-for="entry in entries" :key="entry.key">
      <button type="button" class="entry" @click="emit('select', entry.key)">
        <img class="icon" :src="entry.icon" alt="" />
        <span class="label">{{ entry.label }}</span>
      </button>
    </li>
  </ul>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-activity-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  margin: 0;
  padding: 0 15px;
  list-style: none;
}

.entry {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 36px;
  margin: 0;
  padding: 5px 6px;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-weak);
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
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
