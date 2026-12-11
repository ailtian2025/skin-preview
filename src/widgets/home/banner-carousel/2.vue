<script setup lang="ts">
import { useCarousel } from './parts/use-carousel'
import type { BannerCarouselEmits, BannerCarouselProps } from './types'

/**
 * 主轮播 · 样式 2 通栏式（金辉绿设计稿「轮播图」，390 × 170，无圆角、无外边距）。
 * 图片铺满并居中裁切（设计稿的图为 2:1，上下各裁掉一部分）；交互与样式 1 相同：
 * 左右滑动切换，多于一张时自动播放并显示指示点；手指按住或鼠标悬停时暂停。
 * 只负责显示：点击发出 select，由上层决定跳转。
 */
const props = withDefaults(defineProps<BannerCarouselProps>(), { interval: 4000 })

const emit = defineEmits<BannerCarouselEmits>()

const { track, active, paused, onScroll } = useCarousel(props)
</script>

<template>
  <section v-if="slides.length" class="banner-carousel">
    <div
      ref="track"
      class="track"
      @scroll.passive="onScroll"
      @pointerenter="paused = true"
      @pointerdown="paused = true"
      @pointerleave="paused = false"
      @focusin="paused = true"
      @focusout="paused = false"
    >
      <button
        v-for="slide in slides"
        :key="slide.id"
        type="button"
        class="slide"
        @click="emit('select', slide.id)"
      >
        <img class="image" :src="slide.image" :alt="slide.alt" draggable="false" />
      </button>
    </div>

    <div v-if="slides.length > 1" class="dots" aria-hidden="true">
      <span
        v-for="(slide, index) in slides"
        :key="slide.id"
        class="dot"
        :class="{ 'is-active': index === active }"
      />
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.banner-carousel {
  position: relative;
}

.track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 100%;
  aspect-ratio: 390 / 170;
  padding: 0;
  border: 0;
  background: none;
  scroll-snap-align: start;
  scroll-snap-stop: always;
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

.slide:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}

/* 指示点：设计稿只有一张图未画出，与样式 1 相同，只在多于一张时显示 */
.dots {
  position: absolute;
  bottom: 8px;
  left: 50%;
  display: flex;
  gap: 4px;
  transform: translateX(-50%);
  pointer-events: none;
}

.dot {
  width: 4px;
  height: 4px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-icon-weaker);
  transition:
    width 0.3s,
    background-color 0.3s;
}

.dot.is-active {
  width: 12px;
  background: var(--ep-color-icon-default);
}
</style>
