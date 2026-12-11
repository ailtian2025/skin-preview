<script setup lang="ts">
import texture from './assets/texture.webp'
import type { ModuleFrameSlots } from './types'

/**
 * 模块外框 · 样式 5「纹理底色」（金辉绿设计稿首页账户信息 + 快捷入口的底板）。
 * 铺满整行的凸起背景色，叠一层柔光的纹理图；与上一个模块间隔 24，没有圆角和边框。
 * 组内部件之间的间距由部件自己决定。
 */
defineSlots<ModuleFrameSlots>()
</script>

<template>
  <div class="module-frame">
    <img class="texture" :src="texture" alt="" />
    <div class="content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.module-frame {
  position: relative;
  margin-top: 24px;
  overflow: hidden;
  isolation: isolate;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

/* 纹理图从左侧多出 52 开始铺，只与底色做柔光混合 */
.texture {
  position: absolute;
  top: 0;
  left: -52px;
  width: 494.222px;
  max-width: none;
  height: 278px;
  object-fit: cover;
  opacity: 0.17;
  mix-blend-mode: soft-light;
  pointer-events: none;
  user-select: none;
}

/* 用 flex 排列：组内各部件的外边距相加而不合并，与不分组时的间距一致 */
.content {
  position: relative;
  display: flex;
  flex-direction: column;
}
</style>
