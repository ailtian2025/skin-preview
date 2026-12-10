<script setup lang="ts">
import type { ModuleFrameSlots } from './types'

/**
 * 模块外框 · 样式 3「描边」：透明背景 + 细边框 + 圆角，左右各收进 4，与上一个模块隔开 10。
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
/* 尺寸按设计稿书写，构建时换算为 rem 随屏幕缩放；边框保持 1px 细线 */
.module-frame {
  display: flex;
  flex-direction: column;
  margin: 10px 4px 0;
  padding-bottom: 12px;
  overflow: hidden;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-surface-large);
}
</style>
