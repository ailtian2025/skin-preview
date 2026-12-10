<script setup lang="ts">
/**
 * 占位模块 · 样式 2：实色卡片。与样式 1 用途相同，便于在面板中演示切换样式。
 */
import type { ModulePlaceholderProps } from './types'

withDefaults(defineProps<ModulePlaceholderProps>(), { title: '', height: 120 })
</script>

<template>
  <section class="module-placeholder" :style="{ '--height': height }">
    <span class="title">{{ title }}</span>
  </section>
</template>

<style scoped>
.module-placeholder {
  display: flex;
  align-items: flex-end;
  /* 10px 会被换算成 rem，使高度与其他尺寸一样随屏幕宽度缩放 */
  height: calc(var(--height) * 10px / 10);
  margin: 8px 12px;
  padding: 12px;
  border-radius: var(--ep-border-radius-surface-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-weak);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
}

.title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
