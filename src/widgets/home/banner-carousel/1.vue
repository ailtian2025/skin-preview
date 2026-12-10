<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { BannerCarouselEmits, BannerCarouselProps } from './types'

/**
 * 主轮播 · 样式 1（Figma：首页「轮播 bak」，366 × 130，圆角 surface-small）。
 * 左右滑动切换，多于一张时自动播放并显示指示点；手指按住或鼠标悬停时暂停，页面不可见时不切换。
 * 系统开启「减少动态效果」时不自动播放。只负责显示：点击发出 select，由上层决定跳转。
 */
const props = withDefaults(defineProps<BannerCarouselProps>(), { interval: 4000 })

const emit = defineEmits<BannerCarouselEmits>()

const track = ref<HTMLElement>()
const active = ref(0)
const paused = ref(false)
let timer: number | undefined

function goTo(index: number) {
  const el = track.value
  if (el) el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' })
}

function onScroll() {
  const el = track.value
  if (el && el.clientWidth) active.value = Math.round(el.scrollLeft / el.clientWidth)
}

function stop() {
  window.clearInterval(timer)
  timer = undefined
}

function start() {
  stop()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (props.slides.length < 2 || props.interval <= 0 || reduceMotion) return
  timer = window.setInterval(() => {
    if (!paused.value && !document.hidden) goTo((active.value + 1) % props.slides.length)
  }, props.interval)
}

onMounted(start)
onBeforeUnmount(stop)
watch(() => [props.slides.length, props.interval], start)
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
  margin: 10px 12px 0;
}

.track {
  display: flex;
  overflow-x: auto;
  border-radius: var(--ep-border-radius-surface-small);
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 100%;
  aspect-ratio: 366 / 130;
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
  border-radius: var(--ep-border-radius-surface-small);
}

/* 指示点：设计稿只有一张图未画出，按通用样式补充，只在多于一张时显示 */
.dots {
  position: absolute;
  bottom: 6px;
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
