<script setup lang="ts">
import { ref, watch } from 'vue'
import playIcon from './assets/play.svg'
import type { VideoEmits, VideoProps } from './types'

/**
 * 视频 · 样式 1（Figma：首页「视频区」，366 × 206）。
 * 封面压暗后居中放播放按钮；有视频地址时点击后在原位播放。是否在播放是组件内部的界面状态。
 */
const props = defineProps<VideoProps>()
const emit = defineEmits<VideoEmits>()

const playing = ref(false)

// 换了视频就回到封面
watch(
  () => props.src,
  () => {
    playing.value = false
  },
)

function onPlay() {
  emit('play')
  if (props.src) playing.value = true
}
</script>

<template>
  <section class="video">
    <video
      v-if="playing && src"
      class="player"
      :src="src"
      :poster="poster"
      controls
      autoplay
      playsinline
    />
    <button v-else type="button" class="cover" :aria-label="playLabel" @click="onPlay">
      <img class="poster" :src="poster" alt="" />
      <img class="play" :src="playIcon" alt="" />
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.video {
  position: relative;
  height: 206px;
  margin: 10px 12px 0;
  overflow: hidden;
  border-radius: var(--ep-border-radius-l);
}

.player,
.cover {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.player {
  object-fit: contain;
}

.cover {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

/* 压暗层和描边盖在封面上 */
.cover::after {
  position: absolute;
  inset: 0;
  border: 1.5px solid var(--ep-color-border-selected);
  border-radius: inherit;
  background: var(--ep-neutral-black-black-60);
  content: '';
}

.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

/* 播放图标连同四周的投影：图标本身 54.9 × 54.4，比垂直居中高 6.8 */
.play {
  position: absolute;
  z-index: 1;
  top: 51.24px;
  left: 50%;
  width: 90.349px;
  height: 89.911px;
  transform: translateX(-50%);
}

.cover:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: -2px;
}
</style>
