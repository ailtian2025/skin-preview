<script setup lang="ts">
import type { PromoItem } from '../types'

/**
 * 营销图的一个格子：圆角图片按钮，图片按格子尺寸裁切（object-fit: cover）。
 * 尺寸由各样式的布局决定，这里只负责外观。
 */
defineProps<{
  item: PromoItem
}>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <button type="button" class="promo-card" @click="emit('select', item.id)">
    <img class="image" :src="item.image" :alt="item.alt" draggable="false" />
  </button>
</template>

<style scoped>
.promo-card {
  display: block;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-surface-default);
  background: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

.promo-card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
