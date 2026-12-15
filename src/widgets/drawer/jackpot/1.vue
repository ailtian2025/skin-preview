<script setup lang="ts">
import card from './assets/card.svg'
import wave1 from './assets/wave-1.svg'
import wave2 from './assets/wave-2.svg'
import mascot from './assets/mascot.webp'
import texture from './assets/texture.webp'
import type { DrawerJackpotProps } from './types'

/**
 * 抽屉奖池 · 样式 1（Figma：侧边栏「Jackpot」，310 × 95）。
 * 卡片高 84.7、距顶部 10.16，左边是标题和金额，卡片上叠一层叠加模式的线条纹理；
 * 右侧人物高出卡片顶部、盖在卡片上。卡片随抽屉宽度伸缩，人物贴右侧。只负责显示。
 */
defineProps<DrawerJackpotProps>()
</script>

<template>
  <section class="drawer-jackpot">
    <div class="card">
      <img class="card-bg" :src="card" alt="" />
      <img class="wave" :src="wave1" alt="" />
      <img class="wave" :src="wave2" alt="" />
      <h2 class="title">{{ title }}</h2>
      <p class="prize">
        <span class="currency">{{ currency }}</span>
        <span class="amount">{{ amount }}</span>
      </p>
      <img class="texture" :src="texture" alt="" />
    </div>
    <img class="mascot" :src="mascot" alt="" />
  </section>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-jackpot {
  position: relative;
  height: 95px;
  margin: 0 15px;

  img {
    position: absolute;
    pointer-events: none;
  }
}

.card {
  position: absolute;
  top: 10.16px;
  right: 0;
  left: 0;
  height: 84.699px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-m);
}

/* 底色和渐变描边：按卡片宽度拉伸 */
.card-bg {
  inset: 0;
  width: 100%;
  height: 100%;
}

/* 左下向右上的两层弧形光，超出卡片的部分裁掉 */
.wave {
  top: -49.97px;
  left: -54.21px;
  width: 406.443px;
  height: 152.792px;
}

.title {
  position: absolute;
  top: 13.86px;
  left: 17.79px;
  margin: 0;
  background: var(--ep-dynamic-primary);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  white-space: nowrap;
}

.prize {
  position: absolute;
  top: 44.04px;
  left: 17.79px;
  display: flex;
  align-items: center;
  gap: 5.07px;
  margin: 0;
  white-space: nowrap;
}

.currency {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 23.716px;
  height: 18.634px;
  padding: 0 2px;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-icon-default);
  color: var(--ep-neutral-black-black-80);
  font-size: 13.552px;
  font-weight: var(--ep-font-weight-bold);
  line-height: 1;
}

.amount {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
}

/*
 * 线条纹理：叠加模式盖在卡片上，范围比卡片左右各缩约 1px。
 * 遮罩从上到下渐隐（设计稿 160.35° 方向，44.1px → 144.27px）；遮罩只取透明度。
 */
.texture {
  top: 0.84px;
  left: 1px;
  width: calc(100% - 1.714px);
  height: 83px;
  border-radius: var(--ep-border-radius-l);
  object-fit: cover;
  object-position: left top;
  mix-blend-mode: overlay;
  mask-image: linear-gradient(160.35deg, var(--ep-color-icon-default) 44.1px, transparent 144.27px);
}

/* 人物水平翻转后的切图，顶部与模块顶边对齐（高出卡片 10） */
.mascot {
  top: 0;
  right: 21.17px;
  width: 94.016px;
  height: 94.016px;
}
</style>
