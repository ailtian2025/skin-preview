<script setup lang="ts">
import type { PaymentMethodsProps } from './types'

/**
 * 支付方式 · 样式 1（Figma：首页底部「支付方式」，390 宽）。
 * 每行 3 个 logo，只做展示。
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
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 设计稿中紧接在下载栏下方，没有上间距；顶部一层光晕向下渐隐 */
.payment-methods {
  padding: 21px 22px;
  background: linear-gradient(
    180deg,
    var(--ep-color-background-fill-glow-primary-opacity-40) 0,
    transparent 171px
  );
}

.list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 10px;
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-neutral-black-black-20);
}

.logo {
  width: 64px;
  height: 32px;
  object-fit: contain;
}
</style>
