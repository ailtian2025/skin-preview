<script setup lang="ts">
import type { FooterLicenseProps } from './types'

/**
 * 页脚牌照说明 · 样式 1（Figma：首页「底部信息」中部的运营与牌照文字）。
 */
defineProps<FooterLicenseProps>()
</script>

<template>
  <section class="footer-license">
    <p class="text">{{ text }}</p>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 文字左边与上方「联系我们」对齐（26），宽 318；高度随文字，上下各留 17 */
.footer-license {
  margin-top: 3px;
  padding: 17px 46px 17px 26px;
}

.text {
  margin: 0;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
