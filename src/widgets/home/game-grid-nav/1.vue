<script setup lang="ts">
import IconChevronLeft from '@/components/icons/IconChevronLeft.vue'
import bar from './assets/bar.svg'
import type { GameGridNavEmits, GameGridNavProps } from './types'

/**
 * 标题栏 · 样式 1（Figma：首页「热门标题」，390 × 40）。
 * 左侧图标 + 标题，右侧「查看全部 | 数量 >」按钮。只负责显示：点击按钮发出 action。
 */
withDefaults(defineProps<GameGridNavProps>(), { count: undefined })

const emit = defineEmits<GameGridNavEmits>()
</script>

<template>
  <div class="game-grid-nav">
    <img class="bar" :src="bar" alt="" />
    <h2 class="title">
      <img class="icon" :src="icon" alt="" />
      <span class="title-text">{{ title }}</span>
    </h2>
    <button type="button" class="action" @click="emit('action')">
      <span class="action-label">{{ actionLabel }}</span>
      <template v-if="count">
        <span class="divider" aria-hidden="true" />
        <span class="count">{{ count }}</span>
      </template>
      <IconChevronLeft class="arrow" />
    </button>
  </div>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.game-grid-nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 40px;
  margin-top: 10px;
  padding: 0 12px;
}

/* 顶部圆角、向下渐隐的底色和描边 */
.bar {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 40px;
  pointer-events: none;
}

.title {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  margin: 0;
}

.icon {
  flex: none;
  width: 30px;
  height: 30px;
}

.title-text {
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-l);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.action {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-text-default);
  font: inherit;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.action:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
  border-radius: var(--ep-border-radius-xs);
}

.action-label {
  font-weight: var(--ep-font-weight-medium);
}

.divider {
  width: 1px;
  height: 10px;
  background: currentColor;
}

.count {
  color: var(--ep-color-text-highlight);
  font-weight: var(--ep-font-weight-regular);
}

/* 切图箭头朝左，转成朝右 */
.arrow {
  font-size: 16px;
  transform: rotate(180deg);
}
</style>
