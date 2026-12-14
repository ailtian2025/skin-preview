<script setup lang="ts">
import line from './assets/line.svg'
import type { GameGridNavEmits, GameGridNavProps } from './types'

/**
 * 标题栏 · 样式 2「胶囊式」（Figma：金辉绿首页「游戏盒子」的 top，4036:26140，390 × 50）。
 * 表面色底、底部描边，左侧图标 + 粗体标题，右侧「查看全部 (数量)」胶囊按钮；左上角一条渐隐的高光线。
 * 与游戏列表、加载更多的样式 2 上下相接，连成一整块（设计稿的「游戏盒子」）。
 * 只负责显示：点击按钮发出 action。
 */
withDefaults(defineProps<GameGridNavProps>(), { count: undefined })

const emit = defineEmits<GameGridNavEmits>()
</script>

<template>
  <div class="game-grid-nav">
    <img class="line" :src="line" alt="" />
    <h2 class="title">
      <img class="icon" :src="icon" alt="" />
      <span class="title-text">{{ title }}</span>
    </h2>
    <button type="button" class="action" @click="emit('action')">
      <span>{{ actionLabel }}</span>
      <span v-if="count">({{ count }})</span>
    </button>
  </div>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放；与上一个模块间隔 24（设计稿中各游戏盒子之间的间距） */
.game-grid-nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 50px;
  margin-top: 24px;
  padding: 0 11px;
  border-bottom: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.line {
  position: absolute;
  top: 0;
  left: 19px;
  width: 104px;
  height: 1px;
  pointer-events: none;
}

.title {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  margin: 1px 0 0;
}

.icon {
  flex: none;
  width: 32px;
  height: 32px;
}

.title-text {
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.action {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 1px 10px;
  border: 0;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-icon-brand-secondary);
  color: var(--ep-color-text-inverse);
  font: inherit;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}
</style>
