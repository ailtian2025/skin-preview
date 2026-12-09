<script setup lang="ts">
/**
 * 占位模块 · 样式 1：虚线框。在模块实现之前占住首页里的位置和高度，用于搭建和调整首页布局。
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
  align-items: center;
  justify-content: center;
  /* 10px 会被换算成 rem，使高度与其他尺寸一样随屏幕宽度缩放 */
  height: calc(var(--height) * 10px / 10);
  margin: 8px 12px;
  border: 1px dashed var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-surface-small);
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
}

.title {
  padding: 0 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
