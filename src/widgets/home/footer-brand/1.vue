<script setup lang="ts">
import type { FooterBrandProps } from './types'

/**
 * 页脚品牌与版权 · 样式 1（Figma：首页「底部信息」底部）。
 * 居中的品牌 logo（图形 + 两行字标，与顶部导航的 logo 同比例放大），下方是版权声明和版本号。
 */
defineProps<FooterBrandProps>()
</script>

<template>
  <section class="footer-brand">
    <div class="brand">
      <span class="brand-mark">
        <img class="brand-mark-image" :src="brandMark" alt="" />
      </span>
      <span class="brand-text">
        <span class="brand-name">{{ brandName }}</span>
        <span v-if="brandTagline" class="brand-tagline">{{ brandTagline }}</span>
      </span>
    </div>
    <p class="legal">
      <span>{{ copyright }}</span>
      <span v-if="version">{{ version }}</span>
    </p>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* 自带页脚底色；与上一块的间距 14 用内边距，排在一起时中间不露出页面底色 */
  padding: 14px 12px 49px;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

/* 品牌 logo：图形 + 两行字标，130 × 50 */
.brand {
  display: flex;
  align-items: center;
  max-width: 100%;
  padding: 3.571px 7.143px;
  overflow: hidden;
}

.brand-mark {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 42.857px;
  height: 42.857px;
}

.brand-mark-image {
  width: 28.571px;
  height: 37.5px;
  transform: translate(-0.43px, -1.32px);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--ep-color-text-weak);
  font-family: 'Kodchasan', var(--ep-font-family);
  font-weight: var(--ep-font-weight-bold);
  white-space: nowrap;
}

.brand-name {
  font-size: 17.857px;
  line-height: 17.857px;
}

.brand-tagline {
  font-size: 10.714px;
  line-height: 14.286px;
}

.legal {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 13px 0 0;
  color: var(--ep-color-text-weak);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-align: center;
}
</style>
