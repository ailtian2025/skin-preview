<script setup lang="ts">
import type { ModuleFrameSlots } from './types'

/**
 * 模块外框 · 样式 2「卡片」：凸起的背景色 + 圆角，左右各收进 4，与上一个模块隔开 10。
 * 组内的部件自带左右内边距（通常为 12），所以外框不再加左右内边距，只在底部留白。
 */
defineSlots<ModuleFrameSlots>()
</script>

<template>
  <div class="module-frame">
    <slot />
  </div>
</template>

<style scoped>
/* 尺寸按设计稿书写，构建时换算为 rem 随屏幕缩放 */
.module-frame {
  display: flex;
  flex-direction: column;
  margin: 10px 4px 0;
  padding-bottom: 12px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-surface-large);
  background: var(--ep-color-background-fill-surface-raised-l1);
}
</style>
