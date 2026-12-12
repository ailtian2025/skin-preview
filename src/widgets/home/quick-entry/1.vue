<script setup lang="ts">
import { computed } from 'vue'
import frameTall from './assets/frame-tall.svg'
import frameSquare from './assets/frame-square.svg'
import frameWide from './assets/frame-wide.svg'
import glowTall from './assets/glow-tall.svg'
import glowSquare from './assets/glow-square.svg'
import textureTall from './assets/texture-tall.webp'
import type { QuickEntryEmits, QuickEntryProps } from './types'

/**
 * 快捷入口 · 样式 1（Figma：首页「快捷充值」，366 × 194）。
 * 四个格子：左侧竖长卡片、右上两张方卡、右下一张横卡；入口按顺序填入，多出的不显示。
 * 各格子的底色、镂空边框和光效由样式自带，插图和图标来自入口数据。只负责显示：点击发出 select。
 */
const props = defineProps<QuickEntryProps>()

const emit = defineEmits<QuickEntryEmits>()

/** 每个格子的镂空边框 */
const FRAMES = [frameTall, frameSquare, frameSquare, frameWide] as const

const cards = computed(() =>
  props.entries.slice(0, FRAMES.length).map((entry, index) => ({ entry, slot: index + 1 })),
)
</script>

<template>
  <section class="quick-entry">
    <button
      v-for="{ entry, slot } in cards"
      :key="entry.key"
      type="button"
      class="card"
      :class="`slot-${slot}`"
      @click="emit('select', entry.key)"
    >
      <!-- 竖卡：斜向光带，光带内有光晕和纹理 -->
      <template v-if="slot === 1">
        <span class="band" aria-hidden="true" />
        <img class="frame" :src="FRAMES[0]" alt="" />
        <img class="glow" :src="glowTall" alt="" />
        <img class="texture" :src="textureTall" alt="" />
      </template>
      <!-- 左上方卡：插图后方的光带和光晕 -->
      <template v-else-if="slot === 2">
        <img class="frame" :src="FRAMES[1]" alt="" />
        <span class="band" aria-hidden="true" />
        <img class="glow" :src="glowSquare" alt="" />
      </template>
      <img v-else class="frame" :src="FRAMES[slot - 1]" alt="" />
      <img class="image" :src="entry.image" alt="" />
      <span class="label">
        <img class="icon" :src="entry.icon" alt="" />
        <span class="text">{{ entry.label }}</span>
      </span>
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.quick-entry {
  display: grid;
  grid-template-columns: 140px 105px 105px;
  grid-template-rows: 122.924px 63.076px;
  gap: 8px;
  margin: 10px 12px 0;
}

.card {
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

.card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

.card > * {
  position: absolute;
  pointer-events: none;
}

/* ===== 名称：图标 + 渐变文字 ===== */
.label {
  display: flex;
  align-items: center;
  gap: 3px;
  max-width: calc(100% - 16px);
  height: 21px;
}

.icon {
  flex: none;
  width: 14px;
  height: 14px;
  object-fit: contain;
}

.text {
  overflow: hidden;
  background: var(--ep-dynamic-primary);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ===== 格子 1：左侧竖长卡片 ===== */
.slot-1 {
  grid-row: 1 / 3;
  grid-column: 1;
  background: linear-gradient(
    90deg,
    var(--ep-color-background-fill-surface-lowered),
    var(--ep-color-background-fill-surface-raised-l2)
  );
}

.slot-1 .frame {
  top: 5px;
  left: 3px;
  width: 133px;
  height: 184.3px;
}

/*
 * 光带：旋转 17.73° 的渐变矩形（设计稿 221.99 × 126.594），在卡片内只露出上下两条边。
 * 换算到卡片坐标（140 × 194）的 197.73° 渐变上，上边在 33.12px、下边在 159.72px；
 * 下边留 0.8px 过渡，避免硬边出现锯齿。
 */
.slot-1 .band {
  inset: 0;
  background: linear-gradient(
    197.73deg,
    var(--ep-neutral-transparent) 33.12px,
    var(--ep-color-background-fill-glow-primary-opacity-40) 159.72px,
    transparent 160.5px
  );
}

/*
 * 光晕和纹理用光带的形状和透明度做遮罩。遮罩只取透明度，颜色变量仅提供透明度；
 * 插图沿光带下边裁掉。遮罩按卡片大小铺放，mask-position 是卡片左上角相对元素的位置。
 */
.slot-1 .glow,
.slot-1 .texture {
  mask-image: linear-gradient(
    197.73deg,
    transparent 33.12px,
    var(--ep-color-background-fill-glow-primary-opacity-40) 159.72px,
    transparent 160.5px
  );
  mask-repeat: no-repeat;
  mask-size: 140px 194px;
}

/* 光晕：116 × 116 的圆，模糊后外扩到 285 × 285 */
.slot-1 .glow {
  top: -32.5px;
  left: -122.5px;
  width: 285px;
  height: 285px;
  mask-position: 122.5px 32.5px;
}

.slot-1 .texture {
  top: -90px;
  left: -6px;
  width: 146px;
  height: 314px;
  object-fit: cover;
  mix-blend-mode: overlay;
  mask-position: 6px 90px;
}

.slot-1 .image {
  top: 19px;
  left: 42px;
  width: 80px;
  height: 155px;
  object-fit: contain;
  filter: drop-shadow(2px 2px 4px var(--ep-neutral-black-black-20));
  mask-image: linear-gradient(
    197.73deg,
    var(--ep-color-background-fill-surface-lowered) 159.72px,
    transparent 160.5px
  );
  mask-repeat: no-repeat;
  mask-size: 140px 194px;
  mask-position: -42px -19px;
}

.slot-1 .label {
  top: 151px;
  left: 8px;
}

/* ===== 格子 2、3：右上方卡 ===== */
.slot-2 {
  grid-row: 1;
  grid-column: 2;
  background: linear-gradient(
    90deg,
    var(--ep-color-background-fill-surface-lowered),
    var(--ep-color-background-fill-surface-raised-l1)
  );
}

.slot-3 {
  grid-row: 1;
  grid-column: 3;
  background: linear-gradient(
    180deg,
    var(--ep-color-background-fill-surface-raised-l2),
    var(--ep-color-background-fill-surface-lowered)
  );
}

.slot-2 .frame,
.slot-3 .frame {
  top: 3.073px;
  left: 2.625px;
  width: 99.75px;
  height: 116.778px;
}

/* 插图后方的光带和光晕 */
.slot-2 .band,
.slot-2 .glow {
  top: 33px;
  left: -27px;
  width: 159px;
  height: 90px;
}

.slot-2 .band {
  background: linear-gradient(
    0deg,
    var(--ep-neutral-transparent) 5%,
    var(--ep-color-background-fill-glow-primary-opacity-40) 100%
  );
}

.slot-2 .label,
.slot-3 .label {
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
}

.slot-2 .image {
  top: 31px;
  left: 9px;
  width: 88px;
  height: 88px;
  object-fit: contain;
}

.slot-3 .image {
  top: 45px;
  left: 9px;
  width: 92.928px;
  height: 69.294px;
  object-fit: contain;
  filter: drop-shadow(2px 2px 4px var(--ep-neutral-black-black-20));
}

/* ===== 格子 4：右下横卡 ===== */
.slot-4 {
  grid-row: 2;
  grid-column: 2 / 4;
  background: linear-gradient(
    90deg,
    var(--ep-color-background-fill-surface-raised-l2),
    var(--ep-color-background-fill-surface-lowered)
  );
}

.slot-4 .frame {
  top: 4px;
  left: 5px;
  width: 208px;
  height: 55px;
}

.slot-4 .image {
  top: 8px;
  left: 127px;
  width: 59px;
  height: 48px;
  object-fit: contain;
  filter: drop-shadow(2px 2px 4px var(--ep-neutral-black-black-20));
}

.slot-4 .label {
  top: 20px;
  left: 15px;
}
</style>
