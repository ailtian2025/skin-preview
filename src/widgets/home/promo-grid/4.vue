<script setup lang="ts">
import { computed } from 'vue'
import PromoCard from './parts/PromoCard.vue'
import type { PromoGridEmits, PromoGridProps } from './types'

/**
 * 营销图 · 样式 4：上下 2+1（Figma：_营销图轮播 / 样式=上下 2+1，366 × 124）。
 * 上面一行两格 176 × 56，下面一格占满 366 × 56，取前 3 张。只负责显示：点击发出 select。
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
  grid-template-columns: repeat(2, 176px);
  justify-content: center;
  gap: 12px;
  margin: 10px 12px 0;
}

.cell {
  height: 56px;
}

/* 第 3 张占满一行，比上面两格合起来宽 2px（设计稿如此） */
.cell:nth-child(3) {
  grid-column: 1 / -1;
  justify-self: center;
  width: 366px;
}
</style>
