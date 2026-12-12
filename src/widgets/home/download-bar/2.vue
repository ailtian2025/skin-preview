<script setup lang="ts">
import IconApple from '@/components/icons/IconApple.vue'
import android from './assets/android.webp'
import calendar from './assets/calendar.svg'
import cardArt from './assets/card-art.webp'
import type { DownloadBarEmits, DownloadBarProps } from './types'

/**
 * 下载栏 · 样式 2 卡片式（Figma：金辉绿首页「下载+充值」中的 down，366 × 366）。
 * 圆角卡片，背景是人物插图；左上依次是标签、标题、说明，底部是 iOS / Android 两个按钮。
 * 只负责显示，点击通过 download 事件抛出。
 */
defineProps<DownloadBarProps>()
const emit = defineEmits<DownloadBarEmits>()

/* 日历图标按遮罩使用，颜色跟随主题 */
const calendarMask = `url("${calendar}")`
</script>

<template>
  <section class="download-bar">
    <!-- 背景图、光晕、人物和金币已合成为一张图，铺满卡片 -->
    <img class="art" :src="cardArt" alt="" />

    <span v-if="tag" class="tag">
      <span class="tag-icon" aria-hidden="true" />
      <span class="tag-text">{{ tag }}</span>
    </span>
    <h2 class="title">{{ title }}</h2>
    <p class="description">{{ description }}</p>

    <div class="actions">
      <button type="button" class="action" @click="emit('download', 'ios')">
        <span class="action-icon">
          <IconApple class="apple" />
        </span>
        <span class="action-text">
          <span v-if="actionCaption" class="action-caption">{{ actionCaption }}</span>
          <span class="action-name">{{ iosName ?? iosLabel }}</span>
        </span>
      </button>
      <button type="button" class="action" @click="emit('download', 'android')">
        <span class="action-icon">
          <img class="android" :src="android" alt="" />
        </span>
        <span class="action-text">
          <span v-if="actionCaption" class="action-caption">{{ actionCaption }}</span>
          <span class="action-name">{{ androidName ?? androidLabel }}</span>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 上边距 19.5（即 0.5rem），没有下边距 */
.download-bar {
  position: relative;
  height: 366px;
  margin: 19.5px 12px 0;
  overflow: hidden;
  isolation: isolate;
  border-radius: var(--ep-border-radius-surface-large);
  background: var(--ep-color-background-fill-surface-raised-l1);
  box-shadow: 0 -1px 0 0 var(--ep-neutral-white-white-20);
}

.art {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.tag {
  position: absolute;
  top: 27px;
  left: 16px;
  display: flex;
  gap: 2px;
  align-items: center;
  max-width: calc(100% - 32px);
  padding: 2px 5px;
  border-radius: var(--ep-border-radius-xs);
  background: var(--ep-color-background-fill-glow-primary-opacity-40);
  color: var(--ep-color-icon-brand-secondary);
}

.tag-icon {
  flex: none;
  width: 16px;
  height: 16px;
  background: currentColor;
  mask: v-bind(calendarMask) center / contain no-repeat;
}

.tag-text {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.title {
  position: absolute;
  top: 67px;
  left: 16px;
  max-width: 202px;
  margin: 0;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 说明在左侧 202 宽的区域内，最多 4 行，超出显示省略号 */
.description {
  position: absolute;
  top: 130px;
  left: 16px;
  display: -webkit-box;
  width: 202px;
  margin: 0;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
}

.actions {
  position: absolute;
  top: 294px;
  left: 16px;
  width: 336px;
  display: flex;
  gap: 12px;
}

/* 图标和两行文字整体居中；底边中间有一条两端渐隐的光线 */
.action {
  position: relative;
  display: flex;
  flex: 1 1 0;
  gap: 4px;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 50px;
  padding: 0 8px;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-lowered);
  cursor: pointer;
}

.action::after {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 104px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ep-color-background-fill-glow-primary-opacity-100),
    transparent
  );
  content: '';
  transform: translateX(-50%);
}

.action-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
}

.apple {
  width: 18.991px;
  height: 22.982px;
  color: var(--ep-color-icon-default);
}

.android {
  width: 30px;
  height: 30px;
}

.action-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  margin-top: 2px;
  line-height: 1.5;
  text-align: left;
}

.action-caption,
.action-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.action-caption {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
}

.action-name {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
}

.action:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: 1px;
}
</style>
