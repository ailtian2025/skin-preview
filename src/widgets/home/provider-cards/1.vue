<script setup lang="ts">
import type { ProviderCardsEmits, ProviderCardsProps } from './types'

/**
 * 厂商卡片 · 样式 1（Figma：首页「_热门厂商卡片展示」，卡片 102 × 110，间距 10）。
 * 一行卡片，超出屏幕宽度时左右滑动；卡片上有厂商标志、数量和名称。只负责显示：点击发出 select。
 */
defineProps<ProviderCardsProps>()

const emit = defineEmits<ProviderCardsEmits>()
</script>

<template>
  <section class="provider-cards">
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="card"
      @click="emit('select', item.key)"
    >
      <img class="image" :src="item.image" alt="" />
      <span class="top">
        <img class="logo" :src="item.logo" alt="" />
        <span v-if="item.count" class="count">{{ item.count }}</span>
      </span>
      <span class="name">{{ item.name }}</span>
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.provider-cards {
  display: flex;
  gap: 10px;
  margin-top: 12px;
  padding: 0 12px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.provider-cards::-webkit-scrollbar {
  display: none;
}

.card {
  position: relative;
  flex: none;
  width: 102px;
  height: 110px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-l);
  background: none;
  color: var(--ep-color-text-highlight-white);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}

.image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.top {
  position: absolute;
  top: 0;
  right: 4px;
  left: 5px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 20px;
}

.logo {
  flex: none;
  width: 28px;
  height: 28px;
}

.count {
  padding: 0 5px;
  border-radius: var(--ep-border-radius-surface-small);
  background: var(--ep-color-provider-cards-badge-bg);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
}

.name {
  position: absolute;
  right: 4px;
  bottom: 3.78px;
  left: 4px;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
