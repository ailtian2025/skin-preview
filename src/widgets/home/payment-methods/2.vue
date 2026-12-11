<script setup lang="ts">
import type { PaymentMethodsProps } from './types'

/**
 * 支付方式 · 样式 2 横滑式（Figma：金辉绿首页「下载+充值」中的支付方式，390 × 54）。
 * logo 排成一行、没有底色块，超出屏幕的部分可以左右滑动；两侧盖一层页面底色，向中间渐隐。只做展示。
 */
defineProps<PaymentMethodsProps>()
</script>

<template>
  <section class="payment-methods">
    <ul class="list">
      <li v-for="item in items" :key="item.key" class="item">
        <img class="logo" :src="item.logo" :alt="item.name" />
      </li>
    </ul>
    <span class="fade" aria-hidden="true" />
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 上下各留 24 的模块间距（设计稿中距上方下载卡片 90、距页脚 64） */
.payment-methods {
  position: relative;
  margin: 24px 0;
}

.list {
  display: flex;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  list-style: none;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.list::-webkit-scrollbar {
  display: none;
}

/* 每格 130 × 54，logo 80 × 40 居中 */
.item {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 130px;
  height: 54px;
}

.logo {
  width: 80px;
  height: 40px;
  object-fit: contain;
}

/* 设计稿中遮罩为页面底色、不透明度 90%：两侧最深，到中间完全透明 */
.fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    var(--ep-color-background-fill-body-default) 60px,
    transparent 193.5px,
    var(--ep-color-background-fill-body-default) 327px
  );
  opacity: 0.9;
  pointer-events: none;
}
</style>
