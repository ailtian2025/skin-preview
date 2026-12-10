<script setup lang="ts">
import type { FooterPartnersProps } from './types'

/**
 * 页脚合作徽章 · 样式 1（Figma：首页「底部信息」虚线框，275 × 52）。
 * 徽章在虚线框内横向居中排列，只做展示。
 */
defineProps<FooterPartnersProps>()
</script>

<template>
  <section class="footer-partners">
    <ul class="box">
      <li v-for="item in items" :key="item.key">
        <img class="logo" :src="item.logo" :alt="item.name" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放；边框保持 1px 细线 */
/* 自带页脚底色；与上一块的间距用内边距，排在一起时中间不露出页面底色 */
.footer-partners {
  display: flex;
  justify-content: center;
  padding-top: 13px;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  width: 275px;
  height: 52px;
  margin: 0;
  padding: 0 12px;
  border: 1px dashed var(--ep-color-footer-partners-border);
  border-radius: var(--ep-border-radius-m);
  list-style: none;
}

.box li {
  display: flex;
  min-width: 0;
}

.logo {
  max-width: 100%;
  height: 27px;
  object-fit: contain;
}
</style>
