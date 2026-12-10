<script setup lang="ts">
import { computed } from 'vue'
import ellipseLarge from './assets/ellipse-large.svg'
import ellipseSmall from './assets/ellipse-small.svg'
import texture from './assets/texture.webp'
import type { CustomCardsEmits, CustomCardsProps } from './types'

/**
 * 自定义卡片 · 样式 1「大卡 + 3 小卡」（Figma：首页「_自定义卡片」1-3，366 × 200）。
 * 左侧主卡片：名称标签、金额、插图；右侧三张小卡片：图标 + 名称。只负责显示：点击发出 select。
 */
const props = defineProps<CustomCardsProps>()

const emit = defineEmits<CustomCardsEmits>()

const smallCards = computed(() => props.items.slice(0, 3))
</script>

<template>
  <section class="custom-cards">
    <button type="button" class="primary" @click="emit('select', primary.key)">
      <span class="chip">{{ primary.label }}</span>
      <!-- 叠加模式的光圈：左上大圈和两个小圈 -->
      <img class="ellipse ellipse-1" :src="ellipseLarge" alt="" />
      <img class="ellipse ellipse-2" :src="ellipseSmall" alt="" />
      <img class="ellipse ellipse-3" :src="ellipseSmall" alt="" />
      <span v-if="primary.amount" class="amount">{{ primary.amount }}</span>
      <img class="primary-image" :src="primary.image" alt="" />
    </button>

    <div class="items">
      <button
        v-for="item in smallCards"
        :key="item.key"
        type="button"
        class="item"
        @click="emit('select', item.key)"
      >
        <img class="texture" :src="texture" alt="" />
        <span class="item-content">
          <img class="item-icon" :src="item.icon" alt="" />
          <span class="item-label">{{ item.label }}</span>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.custom-cards {
  display: flex;
  gap: 10px;
  margin: 10px 12px 0;
}

button {
  position: relative;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-l);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

button img,
.primary > span {
  position: absolute;
  pointer-events: none;
}

/* ===== 主卡片 ===== */
.primary {
  flex: none;
  width: 190px;
  height: 200px;
  background: linear-gradient(
    180deg,
    var(--ep-color-custom-cards-primary-start),
    var(--ep-color-custom-cards-primary-end)
  );
}

.chip {
  top: 18px;
  left: 9px;
  display: flex;
  align-items: center;
  max-width: 172px;
  height: 24px;
  padding: 0 7px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-custom-cards-chip-bg);
  color: var(--ep-color-custom-cards-chip-text);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ellipse {
  mix-blend-mode: overlay;
}

.ellipse-1 {
  top: 26px;
  left: -4px;
  width: 279.279px;
  height: 274.491px;
}

.ellipse-2,
.ellipse-3 {
  width: 225.8px;
  height: 233.61px;
}

.ellipse-2 {
  top: 53.74px;
  left: 15.31px;
}

.ellipse-3 {
  top: 112.14px;
  left: 6.22px;
}

.amount {
  top: 43px;
  left: 9px;
  max-width: 172px;
  overflow: hidden;
  color: var(--ep-color-text-brand-primary);
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.primary-image {
  top: 74px;
  left: 34px;
  width: 169.28px;
  height: 133.199px;
  object-fit: contain;
}

/* ===== 小卡片 ===== */
.items {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.item {
  width: 100%;
  height: 60px;
  background: var(--ep-color-custom-cards-item-bg);
}

/* 叠加模式的波浪纹理，按卡片尺寸切图 */
.texture {
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  mix-blend-mode: overlay;
}

.item-content {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  height: 100%;
  /* 设计稿左右各 20；右侧看不出留白，缩到 8 给较长的译文留出宽度 */
  padding: 0 8px 0 20px;
}

.item-icon {
  position: static;
  flex: none;
  width: 38px;
  height: 38px;
}

.item-label {
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-l);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
