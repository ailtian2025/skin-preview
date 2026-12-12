<script setup lang="ts">
import { computed } from 'vue'
import panel from './assets/panel.webp'
import ribbon from './assets/ribbon.svg'
import titleIcon from './assets/title-icon.svg'
import plinth from './assets/plinth.svg'
import frame1 from './assets/frame-1.webp'
import frame2 from './assets/frame-2.webp'
import frame3 from './assets/frame-3.webp'
import type { RankingPodiumProps } from './types'

/**
 * 排行榜前三名 · 样式 1（Figma：首页「排行榜」的上半部分，390 × 298）。
 * 标题 + 领奖台：第 2、1、3 名从左到右排列，带金银铜头像框。只负责显示。
 * 背景渐变按整个排行榜（高 400）绘制，下半截由名次列表 home/ranking-list 接着画，两者上下相接时连成一块。
 */
const props = defineProps<RankingPodiumProps>()

/** 领奖台从左到右是第 2、1、3 名；place 决定位置和头像框 */
const PODIUM = [
  { index: 1, place: 2, frame: frame2 },
  { index: 0, place: 1, frame: frame1 },
  { index: 2, place: 3, frame: frame3 },
] as const

const podium = computed(() =>
  PODIUM.flatMap(({ index, place, frame }) => {
    const entry = props.entries[index]
    return entry ? [{ entry, place, frame }] : []
  }),
)
</script>

<template>
  <section class="ranking-podium">
    <div class="panel">
      <img class="panel-image" :src="panel" alt="" />
      <img class="ribbon" :src="ribbon" alt="" />
      <h2 class="title">
        <img class="title-icon" :src="titleIcon" alt="" />
        <span class="title-text">{{ title }}</span>
      </h2>
    </div>

    <ol class="podium">
      <li
        v-for="{ entry, place, frame } in podium"
        :key="entry.id"
        class="podium-item"
        :class="`place-${place}`"
      >
        <span class="mark" aria-hidden="true">{{ entry.mark }}</span>
        <img class="plinth" :src="plinth" alt="" />
        <img class="avatar" :src="entry.avatar" alt="" />
        <img class="frame" :src="frame" alt="" />
        <span class="podium-info">
          <span class="podium-amount">{{ entry.amount }}</span>
          <span class="podium-name">{{ entry.name }}</span>
        </span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 高度到名次列表开始处（设计稿 298）；超出的背景由 overflow 裁掉，下半截由 home/ranking-list 画 */
.ranking-podium {
  position: relative;
  height: 298px;
  margin-top: 10px;
  overflow: hidden;
}

.ranking-podium img {
  position: absolute;
  pointer-events: none;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ===== 背景与标题 ===== */
/* 渐变按整个排行榜的高度 400 绘制，与 home/ranking-list 的背景接得上 */
.panel {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 400px;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    var(--ep-color-background-fill-surface-raised-l2),
    var(--ep-color-background-fill-surface-lowered)
  );
}

/* 淡淡的背景图，向下渐隐到 309px；遮罩只取透明度 */
.panel-image {
  top: 10px;
  left: -53px;
  width: 505px;
  height: 324px;
  object-fit: cover;
  opacity: 0.1;
  mask-image: linear-gradient(180deg, var(--ep-color-icon-default) -10px, transparent 299px);
}

.ribbon {
  top: 7px;
  left: 69.4px;
  width: 339.623px;
  height: 36px;
}

.title {
  position: absolute;
  top: 11px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 23px;
  max-width: 300px;
  margin: 0;
  transform: translateX(calc(-50% - 6.5px));
}

.ranking-podium .title-icon {
  position: static;
  flex: none;
  width: 17px;
  height: 14px;
}

.title-text {
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ===== 领奖台 ===== */
.podium-item {
  position: absolute;
  width: 100px;
  height: 170px;
}

.place-1 {
  top: 40px;
  left: 144px;
}

.place-2 {
  top: 90px;
  left: 23px;
}

.place-3 {
  top: 100px;
  left: 266px;
}

/* 名次装饰大字：自上而下渐隐 */
.mark {
  position: absolute;
  top: 0;
  left: 5px;
  background: linear-gradient(
    180deg,
    var(--ep-color-text-highlight-white-weakest) 12.963%,
    transparent 75%
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font-size: var(--ep-font-size-xxxl);
  font-weight: var(--ep-font-weight-bold);
  letter-spacing: 7.2px;
  line-height: 1.5;
  white-space: nowrap;
}

.place-1 .mark {
  left: 9px;
}

.plinth {
  top: 85px;
  left: 0;
  width: 100px;
  height: 85px;
}

.avatar {
  width: 66.667px;
  height: 66.667px;
  border-radius: 50%;
  object-fit: cover;
}

.frame {
  width: 100px;
}

.place-1 .avatar {
  top: 40.6px;
  left: 17.67px;
}

.place-1 .frame {
  top: 24px;
  left: 1px;
  height: 102.083px;
}

.place-2 .avatar {
  top: 41.39px;
  left: 16.67px;
}

.place-2 .frame {
  top: 23px;
  left: 0;
  height: 101.563px;
}

.place-3 .avatar {
  top: 41.4px;
  left: 17.5px;
}

.place-3 .frame {
  top: 9px;
  left: 0;
  height: 103.125px;
}

.podium-info {
  position: absolute;
  top: 126px;
  right: 4px;
  left: 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
  text-align: center;
}

.podium-amount,
.podium-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podium-amount {
  color: var(--ep-color-text-brand-primary);
  font-weight: var(--ep-font-weight-bold);
}

.podium-name {
  color: var(--ep-color-text-default);
  font-weight: var(--ep-font-weight-regular);
}
</style>
