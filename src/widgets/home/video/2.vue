<script setup lang="ts">
import { ref, watch } from 'vue'
import playIcon from './assets/play.svg'
import frame from './assets/frame.webp'
import streaks from './assets/streaks.webp'
import type { VideoEmits, VideoProps } from './types'

/**
 * 视频 · 样式 2 带外框（金辉绿设计稿「视频区」`4693:39300`，360 × 206）。
 * 封面压暗后居中放播放按钮，外面套一层紫色的「播放器外框」：边框、底部发光、左下角金币，
 * 四边的光带以「叠加」混合在封面和边框上。外框和光带是固定配色的切图（各主题相同），不响应点击。
 * 有视频地址时点击后在原位播放。是否在播放是组件内部的界面状态。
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
    <div class="screen">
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
    </div>
    <img class="frame" :src="frame" alt="" />
    <img class="streaks" :src="streaks" alt="" />
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/*
 * 外框居中，宽 360；底部发光向下超出 40，不裁剪。
 * 设计稿上下与相邻模块各隔 24：下方的模块（如厂商列表）自带 10 的上边距，这里再留 14
 */
.video {
  position: relative;
  height: 206px;
  margin-top: 24px;
  margin-bottom: 14px;
  isolation: isolate;
}

/* 封面区：外框的窗口之下 */
.screen {
  position: absolute;
  top: 0;
  left: 15px;
  width: 360px;
  height: 202.5px;
  overflow: hidden;
}

.player,
.cover {
  display: block;
  width: 100%;
  height: 100%;
}

.player {
  object-fit: contain;
  background: var(--ep-neutral-black-black-60);
}

.cover {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

/* 压暗层盖在封面上 */
.cover::after {
  position: absolute;
  inset: 0;
  background: var(--ep-neutral-black-black-60);
  content: '';
}

.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 播放图标连同四周的投影，图标圆心在封面区 (180, 101.5) */
.play {
  position: absolute;
  z-index: 1;
  top: 56.54px;
  left: 50%;
  width: 90.349px;
  height: 89.911px;
  transform: translateX(-50%);
}

.cover:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: -12px;
}

/* 外框和光带切图：宽 390（整行），高 246（含底部发光），外框在其中 x = 15 */
.frame,
.streaks {
  position: absolute;
  top: 0;
  left: 0;
  width: 390px;
  height: 246px;
  pointer-events: none;
  user-select: none;
}

.streaks {
  mix-blend-mode: overlay;
}
</style>
