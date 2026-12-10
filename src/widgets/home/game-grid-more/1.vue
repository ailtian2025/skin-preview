<script setup lang="ts">
import { computed } from 'vue'
import IconCircleChevronDown from '@/components/icons/IconCircleChevronDown.vue'
import type { GameGridMoreEmits, GameGridMoreProps } from './types'

/**
 * 游戏列表「加载更多」· 样式 1（Figma：首页「游戏列表_热门」底部）。
 * 上方是加载进度条，下方是「加载更多」按钮。只负责显示：点击按钮发出 load-more。
 */
const props = defineProps<GameGridMoreProps>()

const emit = defineEmits<GameGridMoreEmits>()

const progress = computed(() => (props.total > 0 ? Math.min(props.loaded / props.total, 1) : 1))
const hasMore = computed(() => props.loaded < props.total)
</script>

<template>
  <div class="game-grid-more">
    <div
      class="progress"
      role="progressbar"
      :aria-valuenow="loaded"
      aria-valuemin="0"
      :aria-valuemax="total"
    >
      <span class="progress-fill" :style="{ width: `${progress * 100}%` }" />
    </div>
    <button v-if="hasMore" type="button" class="load-more" @click="emit('load-more')">
      <span>{{ label }}</span>
      <IconCircleChevronDown class="load-more-icon" />
    </button>
  </div>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放；与上方游戏列表的间距为 4 */
.game-grid-more {
  position: relative;
  height: 32px;
  margin-top: 4px;
}

.progress {
  position: absolute;
  top: 0;
  right: 12px;
  left: 12px;
  height: 3px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-surface-raised-l2);
}

.progress-fill {
  display: block;
  height: 100%;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-icon-brand-secondary);
  transition: width 0.3s ease;
}

.load-more {
  position: absolute;
  top: calc(50% - 0.5px);
  left: 50%;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-text-selected);
  font: inherit;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transform: translate(-50%, -50%);
  -webkit-tap-highlight-color: transparent;
}

.load-more:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

.load-more-icon {
  font-size: 12px;
}

@media (prefers-reduced-motion: reduce) {
  .progress-fill {
    transition: none;
  }
}
</style>
