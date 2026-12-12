<script setup lang="ts">
import { computed } from 'vue'
import type { CustomCardsEmits, CustomCardsProps } from './types'

/**
 * 自定义卡片 · 样式 2（Figma：金辉绿「_自定义卡片」8281:35469，宽 360），三种布局：
 * - 1-3（变体「布局=1+3」，高 290）：左侧大卡 206 × 290，右侧竖排 3 张小卡 144 × 90
 * - 1-4（变体「布局=1+4」，高 340）：顶部横幅大卡 360 × 140，下方 2 × 2 共 4 张小卡 175 × 90
 * - 2-3（变体「布局=2+3」，高 190）：上排大卡和中卡 175 × 90（插图在左、名称在右上，大卡不显示金额），
 *   下排 3 张小卡 113 × 90（插图在上、名称在下）
 * 每张卡片都是「模糊背景图 + 透明底插图 + 白色名称」，背景图在运行时做模糊处理；卡片为直角。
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
    <button type="button" class="card primary" @click="emit('select', primary.key)">
      <img v-if="primary.backdrop" class="backdrop" :src="primary.backdrop" alt="" />
      <img class="art" :src="primary.art ?? primary.image" alt="" />
      <span class="text">
        <span class="label">{{ primary.label }}</span>
        <span v-if="primary.amount && layout !== '2-3'" class="amount">{{ primary.amount }}</span>
      </span>
    </button>

    <button
      v-if="mediumCard"
      type="button"
      class="card medium"
      @click="emit('select', mediumCard.key)"
    >
      <img v-if="mediumCard.backdrop" class="backdrop" :src="mediumCard.backdrop" alt="" />
      <img
        class="art"
        :src="mediumCard.art ?? mediumCard.image ?? mediumCard.icon"
        alt=""
      />
      <span class="text">
        <span class="label">{{ mediumCard.label }}</span>
      </span>
    </button>

    <button
      v-for="item in smallCards"
      :key="item.key"
      type="button"
      class="card small"
      @click="emit('select', item.key)"
    >
      <img v-if="item.backdrop" class="backdrop" :src="item.backdrop" alt="" />
      <img class="art" :src="item.art ?? item.icon" alt="" />
      <span class="text">
        <span class="label">{{ item.label }}</span>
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

/* 1-3：大卡占左列三行，小卡竖排在右列；两列按设计稿 206 : 144 分配 */
.custom-cards.is-1-3 {
  grid-template-rows: repeat(3, 90px);
  grid-template-columns: minmax(0, 206fr) minmax(0, 144fr);
}

.is-1-3 .primary {
  grid-row: 1 / -1;
}

/* 1-4：横幅大卡占满第一行，下方两列小卡 */
.custom-cards.is-1-4 {
  grid-template-rows: 140px 90px 90px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.is-1-4 .primary {
  grid-column: 1 / -1;
}

/* 2-3：按 6 列排，上排大卡、中卡各占 3 列，下排小卡各占 2 列 */
.custom-cards.is-2-3 {
  grid-template-rows: repeat(2, 90px);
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

.card {
  position: relative;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-highlight-white);
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

.backdrop,
.art,
.text {
  position: absolute;
  pointer-events: none;
}

/* 背景图铺满并模糊；向外多铺一圈，避免模糊后边缘透出底色 */
.backdrop {
  inset: -12px;
  width: calc(100% + 24px);
  height: calc(100% + 24px);
  object-fit: cover;
  filter: blur(4px);
}

/* 大卡的背景模糊更重 */
.primary .backdrop {
  filter: blur(9px);
}

.art {
  object-fit: contain;
}

.text {
  display: flex;
  flex-direction: column;
  max-width: calc(100% - 24px);
}

.label,
.amount {
  max-width: 100%;
  overflow: hidden;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.label {
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-medium);
}

.amount {
  color: var(--ep-color-custom-cards-amount);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
}

/* ===== 1-3 ===== */
.is-1-3 .primary .text {
  top: 30px;
  left: 24px;
}

/* 大卡插图放在名称下方 */
.is-1-3 .primary .art {
  bottom: 16px;
  left: 8px;
  width: 190px;
  height: 160px;
  object-position: center bottom;
}

/* 小卡：名称在左侧垂直居中，插图在右侧，名称压在插图上层 */
.is-1-3 .small .art,
.is-1-4 .small .art {
  top: 5px;
  width: 64px;
  height: 80px;
}

.is-1-3 .small .art {
  right: 2px;
}

.is-1-3 .small .text,
.is-1-4 .small .text {
  top: 50%;
  left: 15px;
  transform: translateY(-50%);
}

/* ===== 1-4 ===== */
.is-1-4 .primary .text {
  top: 39px;
  left: 23px;
  max-width: 50%;
}

.is-1-4 .primary .art {
  top: -5px;
  right: 0;
  width: 194px;
  height: 150px;
}

.is-1-4 .small .art {
  right: 8px;
  width: 70px;
}

/* ===== 2-3 ===== */
.is-2-3 .label {
  font-size: var(--ep-font-size-xl);
}

/* 上排：插图在左，名称在右上 */
.is-2-3 .primary .text,
.is-2-3 .medium .text {
  top: 12px;
  right: 14px;
  align-items: flex-end;
  max-width: 50%;
}

/* 上排卡片较窄：名称过长时最多换两行，右对齐 */
.is-2-3 .primary .label,
.is-2-3 .medium .label {
  display: -webkit-box;
  line-height: 1.2;
  text-align: right;
  white-space: normal;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.is-2-3 .primary .art {
  top: 2px;
  left: -12px;
  width: 110px;
  height: 85px;
}

.is-2-3 .medium .art {
  top: 5px;
  left: 6px;
  width: 82px;
  height: 82px;
}

/* 下排：插图居中靠上，名称在底部居中 */
.is-2-3 .small .art {
  top: 0;
  left: 50%;
  width: 70px;
  height: 72px;
  transform: translateX(-50%);
  object-position: center bottom;
}

.is-2-3 .small .text {
  right: 4px;
  bottom: 4px;
  left: 4px;
  align-items: center;
  max-width: none;
}
</style>
