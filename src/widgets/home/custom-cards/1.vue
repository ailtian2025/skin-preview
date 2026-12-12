<script setup lang="ts">
import { computed } from 'vue'
import arrow from './assets/arrow.svg'
import ellipseLarge from './assets/ellipse-large.svg'
import ellipseSmall from './assets/ellipse-small.svg'
import texture from './assets/texture.webp'
import type { CustomCardsEmits, CustomCardsProps } from './types'

/**
 * 自定义卡片 · 样式 1（Figma：橄榄绿「_自定义卡片」17072:75289，宽 366），三种布局：
 * - 1-3（变体「1-3」，高 200）：左侧大卡 190 × 200（名称标签、金额、插图），右侧竖排 3 张小卡 166 × 60（图标 + 名称）
 * - 1-4（变体「1-4」，高 238）：顶部横幅大卡 366 × 100，下方 2 × 2 共 4 张小卡 178 × 60（大图标 + 名称 + 箭头）
 * - 2-3（变体「2-3」，高 140）：上排大卡 178 × 70（不显示金额）和中卡 178 × 70（名称 + 右侧插图），
 *   下排 3 张小卡 115 × 60（图标 + 名称）
 * 只负责显示：点击发出 select。
 */
const props = withDefaults(defineProps<CustomCardsProps>(), { layout: '1-3' })

const emit = defineEmits<CustomCardsEmits>()

/** 小卡：1-4 显示前 4 个，其余布局显示前 3 个 */
const smallCards = computed(() => props.items.slice(0, props.layout === '1-4' ? 4 : 3))

/** 中卡：只有 2-3 布局有，显示第 4 个 */
const mediumCard = computed(() => (props.layout === '2-3' ? props.items[3] : undefined))
</script>

<template>
  <section class="custom-cards" :class="`is-${layout}`">
    <button type="button" class="primary" @click="emit('select', primary.key)">
      <span class="chip">{{ primary.label }}</span>
      <!-- 叠加模式的光圈：一个大圈和两个小圈，位置随布局变化 -->
      <img class="ellipse ellipse-1" :src="ellipseLarge" alt="" />
      <img class="ellipse ellipse-2" :src="ellipseSmall" alt="" />
      <img class="ellipse ellipse-3" :src="ellipseSmall" alt="" />
      <span v-if="primary.amount" class="amount">{{ primary.amount }}</span>
      <img class="primary-image" :src="primary.image" alt="" />
    </button>

    <button
      v-if="mediumCard"
      type="button"
      class="item medium"
      @click="emit('select', mediumCard.key)"
    >
      <img class="texture" :src="texture" alt="" />
      <span class="item-content">
        <span class="item-label">{{ mediumCard.label }}</span>
        <span class="medium-art">
          <img class="medium-image" :src="mediumCard.image ?? mediumCard.icon" alt="" />
        </span>
      </span>
    </button>

    <button
      v-for="item in smallCards"
      :key="item.key"
      type="button"
      class="item small"
      @click="emit('select', item.key)"
    >
      <img class="texture" :src="texture" alt="" />
      <span class="item-content">
        <img class="item-icon" :src="item.icon" alt="" />
        <span class="item-label">{{ item.label }}</span>
        <img v-if="layout === '1-4'" class="item-arrow" :src="arrow" alt="" />
      </span>
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.custom-cards {
  display: grid;
  gap: 10px;
  margin: 10px 12px 0;
}

/* 1-3：大卡占左列三行，小卡竖排在右列 */
.custom-cards.is-1-3 {
  grid-template-rows: repeat(3, 60px);
  grid-template-columns: 190px minmax(0, 1fr);
}

.is-1-3 .primary {
  grid-row: 1 / -1;
}

/* 1-4：横幅大卡占满第一行，下方两列小卡 */
.custom-cards.is-1-4 {
  grid-template-rows: 100px 60px 60px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.is-1-4 .primary {
  grid-column: 1 / -1;
}

/* 设计稿中两行小卡之间的间距是 8，比其他间距小 2 */
.is-1-4 .small:nth-of-type(n + 4) {
  margin-top: -2px;
}

/* 2-3：按 6 列排，上排大卡、中卡各占 3 列（178），下排小卡各占 2 列（115） */
.custom-cards.is-2-3 {
  grid-template-rows: 70px 60px;
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.is-2-3 .primary {
  grid-row: 1;
  grid-column: 1 / 4;
}

.is-2-3 .medium {
  grid-row: 1;
  grid-column: 4 / 7;
}

.is-2-3 .small {
  grid-row: 2;
  grid-column: span 2;
}

button {
  position: relative;
  min-width: 0;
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

.primary img,
.primary > span,
.texture {
  position: absolute;
  pointer-events: none;
}

/* ===== 大卡 ===== */
.primary {
  background: linear-gradient(
    180deg,
    var(--ep-color-background-fill-gradients-tertiary-a),
    var(--ep-color-background-fill-gradients-tertiary-b)
  );
}

/* 1-4 的横幅只显示 200 高渐变的上半段 */
.is-1-4 .primary {
  background-repeat: no-repeat;
  background-size: 100% 200px;
}

.chip {
  top: 18px;
  left: 9px;
  display: flex;
  align-items: center;
  max-width: calc(100% - 18px);
  height: 24px;
  padding: 0 7px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-neutral-white-white-100);
  color: var(--ep-color-text-selected);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 2-3 的大卡较窄，插图会盖到标签上：标签放在插图上层，宽度不超过左半边多一点 */
.is-2-3 .chip {
  z-index: 1;
  max-width: 110px;
}

.ellipse {
  mix-blend-mode: overlay;
}

.ellipse-1 {
  width: 279.279px;
  height: 274.491px;
}

.ellipse-2,
.ellipse-3 {
  width: 225.8px;
  height: 233.61px;
}

.is-1-3 .ellipse-1 {
  top: 26px;
  left: -4px;
}

.is-1-3 .ellipse-2 {
  top: 53.74px;
  left: 15.31px;
}

.is-1-3 .ellipse-3 {
  top: 112.14px;
  left: 6.22px;
}

.is-1-4 .ellipse-1 {
  top: -64px;
  left: 64px;
}

.is-1-4 .ellipse-2 {
  top: -36.26px;
  left: 83.31px;
}

.is-1-4 .ellipse-3 {
  top: 22.14px;
  left: 74.22px;
}

.is-2-3 .ellipse-1 {
  top: -60px;
  left: -4px;
}

.is-2-3 .ellipse-2 {
  top: -32.26px;
  left: 15.31px;
}

.is-2-3 .ellipse-3 {
  top: 26.14px;
  left: 6.22px;
}

.amount {
  top: 43px;
  left: 9px;
  max-width: calc(100% - 18px);
  overflow: hidden;
  color: var(--ep-color-text-brand-primary);
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.is-2-3 .amount {
  display: none;
}

.primary-image {
  width: 169.28px;
  height: 133.199px;
  object-fit: contain;
}

.is-1-3 .primary-image {
  top: 74px;
  left: 34px;
}

.is-1-4 .primary-image {
  top: -6px;
  left: 204px;
}

.is-2-3 .primary-image {
  top: -16px;
  left: 34px;
}

/* ===== 小卡、中卡 ===== */
.item {
  background: var(--ep-color-background-fill-surface-raised-l1);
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
  height: 100%;
}

.item-icon {
  flex: none;
  width: 38px;
  height: 38px;
}

.item-label {
  min-width: 0;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-l);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 1-3：图标 + 名称，设计稿左右各 20；右侧看不出留白，缩到 8 给较长的译文留出宽度 */
.is-1-3 .small .item-content {
  gap: 20px;
  padding: 0 8px 0 20px;
}

/* 1-4：大图标 + 名称，箭头靠右 */
.is-1-4 .small .item-content {
  gap: 12px;
  padding: 0 10px 0 12px;
}

.is-1-4 .item-icon {
  width: 56px;
  height: 56px;
}

.is-1-4 .item-label {
  flex: 1 1 auto;
}

/* 设计稿中箭头图标朝左，旋转 180° 后朝右 */
.item-arrow {
  flex: none;
  width: 16px;
  height: 16px;
  transform: rotate(180deg);
}

/* 2-3 下排：图标在左、名称在右，两端对齐 */
.is-2-3 .small .item-content {
  justify-content: space-between;
  gap: 4px;
  padding: 0 6px;
}

/* 2-3 中卡：名称在左，插图在右 */
.medium .item-content {
  justify-content: space-between;
  gap: 4px;
  padding: 0 15px;
}

.medium .item-label {
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
}

.medium-art {
  position: relative;
  flex: none;
  width: 94px;
  height: 68px;
  overflow: hidden;
}

/* 设计稿中插图 114 × 130，在 94 × 68 的窗口里向右偏 16、上下居中 */
.medium-image {
  position: absolute;
  top: -31px;
  left: 6px;
  width: 114px;
  height: 130px;
  object-fit: contain;
}
</style>
