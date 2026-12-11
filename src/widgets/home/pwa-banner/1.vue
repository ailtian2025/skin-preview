<script setup lang="ts">
import IconCornerClose from '@/components/icons/IconCornerClose.vue'
import IconCloudDownload from '@/components/icons/IconCloudDownload.vue'
import coins from './assets/coins.webp'
import type { PwaBannerEmits, PwaBannerProps } from './types'

/**
 * PWA 下载条 · 样式 1（Figma：首页顶部「下载」，390 × 50）。
 * 左上角关闭、App 图标、引导文案、金币装饰、下载按钮。
 * 只负责显示：点击下载发出 install，点击关闭发出 close，是否继续显示由上层决定。
 */
defineProps<PwaBannerProps>()

const emit = defineEmits<PwaBannerEmits>()
</script>

<template>
  <section class="pwa-banner">
    <button type="button" class="close" :aria-label="closeLabel" @click="emit('close')">
      <IconCornerClose class="close-icon" />
    </button>

    <div class="content">
      <span class="app-icon">
        <img class="app-icon-image" :src="appIcon" :alt="appName" />
      </span>
      <p class="message">{{ message }}</p>
      <!-- 装饰：设计稿中金币图水平翻转 -->
      <img class="coins" :src="coins" alt="" />
      <button type="button" class="action" @click="emit('install')">
        <IconCloudDownload class="action-icon" />
        <span class="action-label">{{ actionLabel }}</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.pwa-banner {
  position: relative;
  height: 50px;
  overflow: hidden;
  background: var(--ep-color-background-fill-surface-raised-l2);
  -webkit-tap-highlight-color: transparent;
}

/* 关闭：大圆的圆心落在左上角，圆的外侧被条幅裁掉，只露出右下的四分之一 */
.close {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-icon-default);
  cursor: pointer;
}

.close-icon {
  position: absolute;
  top: -30.21px;
  left: -29.3px;
  font-size: 62.21px;
}

.content {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 100%;
  padding: 0 11px 0 37px;
}

/* App 图标：白色圆角底板 + 透明底图标 */
.app-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 8.84px;
  background: var(--ep-color-background-fill-app-icon);
}

.app-icon-image {
  width: 18.26px;
  height: 23.97px;
  /* 设计稿中图标略偏左上 */
  transform: translate(-1.1px, -0.57px);
}

.message {
  display: -webkit-box;
  flex: 1 1 auto;
  min-width: 0;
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

.coins {
  flex: none;
  width: 32px;
  height: 24px;
  object-fit: cover;
  transform: scaleX(-1);
}

.action {
  display: flex;
  flex: none;
  align-items: center;
  gap: 5px;
  padding: 8px 10px;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-pwa-banner-action-bg);
  color: var(--ep-color-text-inverse);
  cursor: pointer;
}

.action-icon {
  flex: none;
  font-size: 16px;
}

.action-label {
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  white-space: nowrap;
}

.close:focus-visible,
.action:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
