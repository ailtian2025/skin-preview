<script setup lang="ts">
import { computed } from 'vue'
import type { ProviderCardsEmits, ProviderCardsProps } from './types'

/**
 * 热门厂商 · 样式 2（Figma：金辉绿「_热门厂商卡片展示」8281:35425），两种布局：
 * - 滑动（scroll，变体「样式=滑动」8281:35443）：一行卡片 154 × 148，间距 10，超出宽度时左右滑动
 * - 平铺（tile，变体「样式=平铺」8281:35426）：一行两张卡片平分宽度，高 168，只显示列表的前两个厂商
 * 卡片为描边的表面色底：上方是封面插画（底部渐变压暗，单色标志居中贴底），下方左侧名称、右侧数量。
 * 只负责显示：点击发出 select。
 */
const props = withDefaults(defineProps<ProviderCardsProps>(), { layout: 'scroll' })

const emit = defineEmits<ProviderCardsEmits>()

/** 平铺只放两张卡片（与设计稿一致），显示列表的前两个 */
const TILE_COUNT = 2

const cards = computed(() =>
  props.layout === 'tile' ? props.items.slice(0, TILE_COUNT) : props.items,
)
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
      <span class="cover">
        <img class="cover-image" :src="item.cover ?? item.image" alt="" />
        <span class="mask" />
        <img class="logo" :src="item.monoLogo ?? item.logo" alt="" />
      </span>
      <span class="footer">
        <span class="name">{{ item.name }}</span>
        <span v-if="item.count" class="count">{{ item.count }}</span>
      </span>
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.provider-cards {
  margin-top: 12px;
  padding: 0 12px;
}

/* 滑动：一行卡片，左右滑动 */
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

/* 平铺：一行两张卡片 */
.provider-cards.is-tile {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.card {
  position: relative;
  flex: none;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.is-scroll .card {
  width: 154px;
  height: 148px;
}

.is-tile .card {
  height: 168px;
}

.card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}

/* 封面：距卡片边缘约 4.5，上方小圆角、下方大圆角 */
.cover {
  position: absolute;
  top: 5px;
  right: 4px;
  left: 4px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-m) var(--ep-border-radius-m) 16px 16px;
  pointer-events: none;
}

.is-scroll .cover {
  height: 107px;
}

.is-tile .cover {
  height: 122px;
}

.cover-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 底部渐变：设计稿中遮罩固定高 132，两种布局都从顶部开始，平铺的封面更高，底部压得更暗 */
.mask {
  position: absolute;
  top: -1px;
  right: 0;
  left: 0;
  height: 132px;
  background: linear-gradient(
    180deg,
    transparent 3%,
    var(--ep-color-provider-cards-mask) 92%
  );
}

.logo {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}

.is-scroll .logo {
  width: 36px;
  height: 36px;
}

.is-tile .logo {
  width: 42px;
  height: 42px;
}

/* 名称 + 数量：在封面下方的区域内垂直居中 */
.footer {
  position: absolute;
  right: 4px;
  bottom: 0;
  left: 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.is-scroll .footer {
  top: 112px;
}

.is-tile .footer {
  top: 127px;
  padding: 0 1px 0 2px;
}

.name {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.is-tile .name {
  font-size: var(--ep-font-size-m);
}

.count {
  flex: none;
  padding: 2px 5px;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-body-default);
  color: var(--ep-color-text-brand-primary);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
}
</style>
