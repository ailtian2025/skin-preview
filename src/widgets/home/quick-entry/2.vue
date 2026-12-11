<script setup lang="ts">
import { computed } from 'vue'
import glow1 from './assets/glow-tile-1.svg'
import glow2 from './assets/glow-tile-2.svg'
import glow3 from './assets/glow-tile-3.svg'
import glow4 from './assets/glow-tile-4.svg'
import stripes from './assets/stripes-tile.svg'
import type { QuickEntryEmits, QuickEntryProps } from './types'

/**
 * 快捷入口 · 样式 2 方块式（金辉绿设计稿「Frame 1410103057」，四个等宽方块 84 × 63）。
 * 每块左上角是名称，右下角是方形小插图（优先用 thumb），底下衬一团彩色光晕和斜纹；
 * 光晕颜色按格子位置固定为紫、绿、红、蓝（装饰底图，各主题相同）。最多显示四个入口。
 */
const props = defineProps<QuickEntryProps>()

const emit = defineEmits<QuickEntryEmits>()

const GLOWS = [glow1, glow2, glow3, glow4]

const tiles = computed(() => props.entries.slice(0, 4))
</script>

<template>
  <section class="quick-entry">
    <button
      v-for="(entry, index) in tiles"
      :key="entry.key"
      type="button"
      class="tile"
      :class="`tile-${index + 1}`"
      @click="emit('select', entry.key)"
    >
      <img class="glow" :src="GLOWS[index]" alt="" />
      <img class="stripes" :src="stripes" alt="" />
      <img class="thumb" :src="entry.thumb ?? entry.image" alt="" />
      <span class="label">{{ entry.label }}</span>
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.quick-entry {
  display: flex;
  gap: 10px;
  margin: 23px 12px 29px;
}

.tile {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: 63px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-body-default);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* 内阴影压在最上层：底部一道暗边、顶部一道亮线 */
.tile::after {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow:
    inset 0 -4px 0 var(--ep-color-quick-entry-tile-shadow),
    inset 0 1px 0 var(--ep-color-quick-entry-tile-highlight);
  content: '';
  pointer-events: none;
}

.tile img {
  position: absolute;
  max-width: none;
  pointer-events: none;
  user-select: none;
}

/* 光晕：直径 68 的模糊圆，切图四周各留出 58.2 的模糊范围 */
.glow {
  top: -37.2px;
  left: -20.2px;
  width: 184.4px;
  height: 184.4px;
}

.tile-2 .glow {
  top: -34.2px;
  left: -23.2px;
}

.stripes {
  top: -8px;
  left: -27px;
  width: 140.355px;
  height: 135px;
}

.thumb {
  right: 0;
  bottom: 0;
  width: 42px;
  height: 42px;
  object-fit: contain;
}

.label {
  position: absolute;
  top: 3px;
  left: 6px;
  max-width: calc(100% - 12px);
  overflow: hidden;
  color: var(--ep-color-text-highlight-white);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tile:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
