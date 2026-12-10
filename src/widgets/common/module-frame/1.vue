<script setup lang="ts">
import type { ModuleFrameSlots } from './types'

/**
 * 模块外框 · 样式 1「无外框」：没有背景、边框和额外间距，组内的部件和不分组时显示得一样。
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
}
</style>
