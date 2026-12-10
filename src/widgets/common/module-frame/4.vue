<script setup lang="ts">
import type { ModuleFrameSlots } from './types'

/**
 * 模块外框 · 样式 4「通栏底色」：铺满整行的凸起背景色，没有边距、圆角和边框，紧接上一个模块。
 * 用于页脚这类整块换底色的区域；组内部件之间的间距由部件自己决定。
 */
defineSlots<ModuleFrameSlots>()
</script>

<template>
  <div class="module-frame">
    <slot />
  </div>
</template>

<style scoped>
/* 用 flex 排列：组内各部件的外边距相加而不合并，与不分组时的间距一致 */
.module-frame {
  display: flex;
  flex-direction: column;
  background: var(--ep-color-background-fill-surface-raised-l1);
}
</style>
