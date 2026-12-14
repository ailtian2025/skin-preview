<script setup lang="ts">
import { computed } from 'vue'
import IconCircleChevronDown from '@/components/icons/IconCircleChevronDown.vue'
import type { GameGridMoreEmits, GameGridMoreProps } from './types'

/**
 * 游戏列表「加载更多」· 样式 2「通栏按钮」（Figma：金辉绿首页「游戏盒子」的 more，4036:26473，390 × 38）。
 * 表面色底、顶部描边，居中「加载更多」+ 品牌色下拉图标；没有进度条。与标题栏、游戏列表的样式 2 上下相接连成一整块。
 * 已全部加载时只保留底栏、不显示按钮。只负责显示：点击按钮发出 load-more。
 */
const props = defineProps<GameGridMoreProps>()

const emit = defineEmits<GameGridMoreEmits>()

const hasMore = computed(() => props.loaded < props.total)
</script>

<template>
  <div class="game-grid-more">
    <button v-if="hasMore" type="button" class="load-more" @click="emit('load-more')">
      <span>{{ label }}</span>
      <IconCircleChevronDown class="load-more-icon" />
    </button>
  </div>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.game-grid-more {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding-bottom: 2px;
  border-top: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.load-more {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-text-default);
  font: inherit;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.25;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

.load-more-icon {
  font-size: 12px;
  color: var(--ep-color-icon-brand-secondary);
}
</style>
