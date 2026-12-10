<script setup lang="ts">
import { computed } from 'vue'
import PromoCard from './parts/PromoCard.vue'
import type { PromoGridEmits, PromoGridProps } from './types'

/**
 * 营销图 · 样式 2：平铺 1×2（Figma：_营销图轮播 / 样式=平铺 1*2，366 × 56）。
 * 一行两列，每格 176 × 56，取前 2 张。只负责显示：点击发出 select。
 */
const props = defineProps<PromoGridProps>()

const emit = defineEmits<PromoGridEmits>()

const visible = computed(() => props.items.slice(0, 2))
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
  grid-template-columns: repeat(2, 176px);
  justify-content: center;
  gap: 12px;
  margin: 10px 12px 0;
}

.cell {
  height: 56px;
}
</style>
