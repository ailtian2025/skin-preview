<script setup lang="ts">
import { computed } from 'vue'
import type { ProviderCardsEmits, ProviderCardsProps } from './types'

/**
 * 热门厂商 · 样式 1（Figma：橄榄绿「_热门厂商卡片展示」17072:75021），两种布局：
 * - 滑动（scroll，变体「滑动」17072:75044）：一行竖卡 102 × 110，间距 10，超出屏幕宽度时左右滑动；
 *   标志和数量在顶部，名称在底部居中
 * - 平铺（tile，变体「平铺」17072:75022）：一行两张横卡 178 × 80，间距 10，只显示列表的前两个厂商；
 *   名称在右侧上方，标志和数量在底部两端
 * 卡片背景图由运营按厂商、按布局出图（底色、渐变已合在图里）。只负责显示：点击发出 select。
 */
const props = withDefaults(defineProps<ProviderCardsProps>(), { layout: 'scroll' })

const emit = defineEmits<ProviderCardsEmits>()

/** 平铺只放两张卡片（与设计稿一致），显示列表的前两个 */
const TILE_COUNT = 2

const cards = computed(() =>
  props.layout === 'tile' ? props.items.slice(0, TILE_COUNT) : props.items,
)

const imageOf = (item: ProviderCardsProps['items'][number]) =>
  props.layout === 'tile' ? (item.tileImage ?? item.image) : item.image
</script>

<template>
  <section class="provider-cards" :class="`is-${layout}`">
    <button
      v-for="item in cards"
      :key="item.key"
      type="button"
      class="card"
      @click="emit('select', item.key)"
    >
      <img class="image" :src="imageOf(item)" alt="" />
      <span class="meta">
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
  margin-top: 12px;
  padding: 0 12px;
}

/* 滑动：一行竖卡，左右滑动 */
.provider-cards.is-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.provider-cards.is-scroll::-webkit-scrollbar {
  display: none;
}

/* 平铺：一行两张横卡 */
.provider-cards.is-tile {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.card {
  position: relative;
  flex: none;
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

.is-scroll .card {
  width: 102px;
  height: 110px;
}

.is-tile .card {
  height: 80px;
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

/* 标志 + 数量：滑动时在顶部，平铺时在底部 */
.meta {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 20px;
}

.is-scroll .meta {
  top: 0;
  right: 4px;
  left: 5px;
}

.is-tile .meta {
  top: 57px;
  right: 10px;
  left: 10px;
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

/* 名称：滑动时在底部居中，平铺时在右侧插画之外的区域居中 */
.name {
  position: absolute;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.is-scroll .name {
  right: 4px;
  bottom: 3.78px;
  left: 4px;
}

/* 设计稿中名称的中心距卡片左边 136.5（卡片宽 178） */
.is-tile .name {
  top: 21px;
  right: 0;
  left: 95px;
}
</style>
