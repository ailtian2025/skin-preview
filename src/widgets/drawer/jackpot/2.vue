<script setup lang="ts">
import slotMachine from './assets/slot-machine.webp'
import type { DrawerJackpotProps } from './types'

/**
 * 抽屉奖池 · 样式 2（金辉绿 Figma：侧边栏「Jackpot」）。
 * 左边老虎机图标，右边两行斜体：金额（含货币符号）和标题，文字带一圈主色光晕。只负责显示。
 */
defineProps<DrawerJackpotProps>()
</script>

<template>
  <section class="drawer-jackpot">
    <img class="icon" :src="slotMachine" alt="" />
    <div class="text">
      <p class="amount">{{ currency }} {{ amount }}</p>
      <h2 class="title">{{ title }}</h2>
    </div>
  </section>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-jackpot {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 8px 12px 0;
}

.icon {
  flex: none;
  width: 56px;
  height: 56px;
}

/* 设计稿的光晕为固定的青色，这里用主题的主色光晕 */
.text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  font-style: italic;
  font-weight: var(--ep-font-weight-bold);
  line-height: 0.9;
  text-shadow: 0 0 10px var(--ep-color-background-fill-glow-primary-opacity-100);
}

.amount,
.title {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.amount {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
}

/* 标题：主色到信息色的渐变字 */
.title {
  padding-right: 2px;
  background: linear-gradient(90deg, var(--ep-color-text-brand-primary), var(--ep-color-text-info));
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font-size: var(--ep-font-size-xs);
  font-weight: inherit;
  text-transform: uppercase;
}
</style>
