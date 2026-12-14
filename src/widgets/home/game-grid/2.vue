<script setup lang="ts">
import jackpotImage from './assets/jackpot.webp'
import type { GameGridEmits, GameGridProps } from './types'

/**
 * 游戏列表 · 样式 2「4 列直角」（Figma：金辉绿首页「游戏盒子」的「4 列」，4036:26148）。
 * 表面色底，4 列直角封面（80.25 × 105.5，间距 15），与标题栏、加载更多的样式 2 上下相接连成一整块。
 * showJackpot 且有 jackpot 时，首格是 2 × 2 的奖池大图（4036:26149：彩灯边框、JACKPOT 字样、皇冠老虎机合成为一张切图，
 * 金额是文字），游戏从它右侧开始排。
 * 只负责显示：点击封面发出 select；奖池大图不响应点击。加载进度和「加载更多」是单独的部件 home/game-grid-more。
 */
withDefaults(defineProps<GameGridProps>(), { showJackpot: false, jackpot: undefined })

const emit = defineEmits<GameGridEmits>()
</script>

<template>
  <section class="game-grid">
    <div v-if="showJackpot && jackpot" class="jackpot">
      <img class="jackpot-image" :src="jackpotImage" alt="" />
      <span class="jackpot-amount" :style="{ '--chars': jackpot.length }">{{ jackpot }}</span>
    </div>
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

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.game-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  padding: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

/* 奖池大图：占左上角 2 × 2 格，四周各收进 1（设计稿 176 × 227 的格子里是 174 × 225 的图） */
.jackpot {
  position: relative;
  grid-row: span 2;
  grid-column: span 2;
  margin: 0 1px;
  container-type: inline-size;
  filter: drop-shadow(0 1.75px 1.5px var(--ep-neutral-black-black-70));
}

.jackpot-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/*
 * 金额：JACKPOT 字样下方居中，设计稿 21 号粗体（没有对应的字号变量），13 个字符（如 6,546,238,688）时正好占满设计稿的 149 宽。
 * 更长时按字符数（--chars）缩小字号，保证完整显示：每个字符约 0.55em，可用宽度约为图宽的 86%
 */
.jackpot-amount {
  position: absolute;
  top: 72px;
  right: 6px;
  left: 6px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ep-color-text-highlight);
  font-size: min(21px, calc(157cqw / var(--chars, 13)));
  font-weight: var(--ep-font-weight-bold);
  line-height: 1;
  white-space: nowrap;
}

.cover {
  aspect-ratio: 80.25 / 105.5;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: var(--ep-color-background-fill-surface-raised-l2);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

.cover-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
