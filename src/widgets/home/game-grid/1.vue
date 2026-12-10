<script setup lang="ts">
import type { GameGridEmits, GameGridProps } from './types'

/**
 * 游戏列表 · 样式 1「4 列」（Figma：首页「游戏列表_热门」，封面 85 × 114，间距 8）。
 * 只负责显示：点击封面发出 select。加载进度和「加载更多」是单独的部件 home/game-grid-more。
 */
defineProps<GameGridProps>()

const emit = defineEmits<GameGridEmits>()
</script>

<template>
  <section class="game-grid">
    <button
      v-for="game in games"
      :key="game.id"
      type="button"
      class="cover"
      @click="emit('select', game.id)"
    >
      <img class="cover-image" :src="game.image" :alt="game.name" loading="lazy" />
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.game-grid {
  display: grid;
  grid-template-columns: repeat(4, 85px);
  gap: 8px;
  justify-content: center;
  margin-top: 10px;
}

.cover {
  width: 85px;
  height: 114px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-surface-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.cover:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

.cover-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
