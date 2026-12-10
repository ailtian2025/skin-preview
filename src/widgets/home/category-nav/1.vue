<script setup lang="ts">
import tab from './assets/tab.svg'
import type { CategoryNavEmits, CategoryNavProps } from './types'

/**
 * 分类导航 · 样式 1（Figma：首页「tab栏」，390 × 40）。
 * 一行固定宽度的标签（93 × 40，间距 9），超出屏幕宽度时左右滑动。只负责显示：点击发出 select。
 */
defineProps<CategoryNavProps>()

const emit = defineEmits<CategoryNavEmits>()
</script>

<template>
  <nav class="category-nav">
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="tab"
      @click="emit('select', item.key)"
    >
      <img class="tab-bg" :src="tab" alt="" />
      <span class="content">
        <img class="icon" :src="item.icon" alt="" />
        <span class="label">{{ item.label }}</span>
      </span>
    </button>
  </nav>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.category-nav {
  display: flex;
  gap: 9px;
  margin-top: 10px;
  padding: 0 12px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.category-nav::-webkit-scrollbar {
  display: none;
}

.tab {
  position: relative;
  flex: none;
  width: 93px;
  height: 40px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.tab:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
  border-radius: var(--ep-border-radius-m);
}

/* 底色、顶部凹口和渐隐描边 */
.tab-bg {
  position: absolute;
  inset: 0;
  width: 93px;
  height: 40px;
  pointer-events: none;
}

.content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  height: 100%;
  padding: 0 4px;
}

.icon {
  flex: none;
  width: 30px;
  height: 30px;
}

.label {
  min-width: 0;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
