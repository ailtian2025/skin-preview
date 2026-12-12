<script setup lang="ts">
import IconAndroid from '@/components/icons/IconAndroid.vue'
import IconApple from '@/components/icons/IconApple.vue'
import decoration from './assets/decoration.svg'
import mascot from './assets/mascot.webp'
import type { DownloadBarEmits, DownloadBarProps } from './types'

/**
 * 下载栏 · 样式 1（Figma：首页底部「下载栏」，390 × 266）。
 * 上方是装饰图形和吉祥物，下方面板放标题、说明和 Android / iOS 两个下载按钮；只负责显示，点击通过 download 事件抛出。
 */
defineProps<DownloadBarProps>()
const emit = defineEmits<DownloadBarEmits>()
</script>

<template>
  <section class="download-bar">
    <img class="decoration" :src="decoration" alt="" />
    <img class="mascot" :src="mascot" alt="" />

    <div class="panel">
      <span class="ribbon" aria-hidden="true" />
      <h2 class="title">{{ title }}</h2>
      <p class="description">{{ description }}</p>
      <div class="actions">
        <button type="button" class="action android" @click="emit('download', 'android')">
          <IconAndroid class="action-icon" />
          <span class="action-label">{{ androidLabel }}</span>
        </button>
        <button type="button" class="action ios" @click="emit('download', 'ios')">
          <IconApple class="action-icon" />
          <span class="action-label">{{ iosLabel }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.download-bar {
  position: relative;
  height: 266px;
  margin-top: 10px;
}

.decoration,
.mascot {
  position: absolute;
  pointer-events: none;
}

.decoration {
  top: 1px;
  left: 33px;
  width: 333.649px;
  height: 163px;
}

/* 吉祥物已按设计稿的遮罩导出，下沿被面板盖住 */
.mascot {
  top: 6px;
  left: 108px;
  width: 158px;
  height: 211px;
}

.panel {
  position: absolute;
  top: 95px;
  left: 0;
  width: 100%;
  height: 171px;
  overflow: hidden;
  background: linear-gradient(
    0deg,
    var(--ep-color-background-fill-active-primary),
    var(--ep-neutral-transparent)
  );
}

/* 标题底下从左侧伸出的光带 */
.ribbon {
  position: absolute;
  top: 21px;
  left: -39px;
  width: 195px;
  height: 36px;
  border-radius: var(--ep-border-radius-infinity);
  background: linear-gradient(
    270deg,
    var(--ep-color-background-fill-glow-primary-opacity-100),
    var(--ep-neutral-transparent)
  );
}

.title {
  position: absolute;
  top: 25px;
  left: 23px;
  max-width: 130px;
  margin: 0;
  overflow: hidden;
  color: var(--ep-color-text-inverse);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.description {
  position: absolute;
  top: 69px;
  left: 20px;
  display: -webkit-box;
  width: 353px;
  margin: 0;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.actions {
  position: absolute;
  top: 122px;
  left: 12px;
  display: flex;
  gap: 10px;
  width: 366px;
}

.action {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  min-width: 0;
  height: 37.055px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  cursor: pointer;
}

.android {
  gap: 4px;
  background: var(--ep-color-btn-level-3-bg);
  color: var(--ep-color-btn-level-3-text);
}

/* 设计稿中 iOS 按钮的图标与文字间距比 Android 大 */
.ios {
  gap: 16px;
  background: var(--ep-color-btn-level-2-bg);
  color: var(--ep-color-btn-level-2-text);
}

.action-icon {
  flex: none;
  color: var(--ep-color-icon-inverse);
  font-size: 20px;
}

.action-label {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.action:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: 1px;
}
</style>
