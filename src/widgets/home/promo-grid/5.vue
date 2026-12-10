<script setup lang="ts">
import { computed } from 'vue'
import PromoCard from './parts/PromoCard.vue'
import type { PromoGridEmits, PromoGridProps } from './types'

/**
 * 营销图 · 样式 5：左右 2+1（Figma：_营销图轮播 / 样式=左右 2+1，366 × 124）。
 * 左侧上下两格 190 × 56，右侧一格 164 × 124 占两行，取前 3 张。只负责显示：点击发出 select。
 */
const props = defineProps<PromoGridProps>()

const emit = defineEmits<PromoGridEmits>()

const visible = computed(() => props.items.slice(0, 3))
</script>

<template>
  <section v-if="visible.length" class="promo-grid">
    <PromoCard
      v-for="item in visible"
      :key="item.id"
      class="cell"
      :item="item"
      @select="emit('select', $event)"
    />
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.promo-grid {
  display: grid;
  grid-template-columns: 190px 164px;
  grid-template-rows: 56px 56px;
  justify-content: center;
  gap: 12px;
  margin: 10px 12px 0;
}

.cell:nth-child(1) {
  grid-area: 1 / 1;
}

.cell:nth-child(2) {
  grid-area: 2 / 1;
}

/* 第 3 张在右侧占两行 */
.cell:nth-child(3) {
  grid-area: 1 / 2 / 3 / 3;
}
</style>
