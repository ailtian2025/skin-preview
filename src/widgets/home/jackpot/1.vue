<script setup lang="ts">
import card from './assets/card.svg'
import wave1 from './assets/wave-1.svg'
import wave2 from './assets/wave-2.svg'
import mascot from './assets/mascot.webp'
import texture from './assets/texture.webp'
import type { JackpotProps } from './types'

/**
 * 奖池 · 样式 1（Figma：首页「jackpot」，366 × 112）。
 * 卡片高 100、距顶部 12；右侧人物高出卡片顶部，卡片上叠一层叠加模式的线条纹理。只负责显示。
 */
defineProps<JackpotProps>()
</script>

<template>
  <section class="jackpot">
    <div class="card">
      <img class="card-bg" :src="card" alt="" />
      <img class="wave" :src="wave1" alt="" />
      <img class="wave" :src="wave2" alt="" />
      <h2 class="title">{{ title }}</h2>
      <p class="prize">
        <span class="currency">{{ currency }}</span>
        <span class="amount">{{ amount }}</span>
      </p>
    </div>
    <img class="mascot" :src="mascot" alt="" />
    <img class="texture" :src="texture" alt="" />
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.jackpot {
  position: relative;
  height: 112px;
  margin: 10px 12px 0;
}

.jackpot img {
  position: absolute;
  pointer-events: none;
}

.card {
  position: absolute;
  top: 12px;
  left: 0;
  width: 366px;
  height: 100px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-l);
}

/* 底色和渐变描边 */
.card-bg {
  inset: 0;
  width: 366px;
  height: 100px;
}

/* 左下向右上的两层弧形光，超出卡片的部分裁掉 */
.wave {
  top: -59px;
  left: -64px;
  width: 479.866px;
  height: 180.394px;
}

.title {
  position: absolute;
  top: 14px;
  left: 21px;
  margin: 0;
  background: var(--ep-dynamic-primary);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;
}

.prize {
  position: absolute;
  top: 52px;
  left: 21px;
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  white-space: nowrap;
}

.currency {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 22px;
  padding: 0 4px;
  border-radius: 5px;
  background: var(--ep-color-icon-default);
  color: var(--ep-color-jackpot-currency-text);
  font-size: var(--ep-font-size-l);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
}

.amount {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
}

/* 人物水平翻转后的切图，顶部高出卡片 12 */
.mascot {
  top: 0;
  left: 230px;
  width: 111px;
  height: 111px;
}

/*
 * 线条纹理：叠加模式盖在卡片（含人物）上，范围比卡片四边各缩 1px。
 * 遮罩从左上到右下渐隐（设计稿 160.35° 方向，52.08px → 170.36px）；遮罩只取透明度。
 */
.texture {
  top: 13px;
  left: 1px;
  width: 364px;
  height: 98px;
  border-radius: var(--ep-border-radius-xl);
  mix-blend-mode: overlay;
  mask-image: linear-gradient(
    160.35deg,
    var(--ep-color-icon-default) 52.08px,
    transparent 170.36px
  );
}
</style>
