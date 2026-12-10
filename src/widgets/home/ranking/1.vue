<script setup lang="ts">
import { computed } from 'vue'
import panel from './assets/panel.webp'
import ribbon from './assets/ribbon.svg'
import titleIcon from './assets/title-icon.svg'
import plinth from './assets/plinth.svg'
import rowBar from './assets/row-bar.svg'
import frame1 from './assets/frame-1.webp'
import frame2 from './assets/frame-2.webp'
import frame3 from './assets/frame-3.webp'
import type { RankingProps } from './types'

/**
 * 排行榜 · 样式 1（Figma：首页「排行榜」，390 × 473）。
 * 上方领奖台：第 2、1、3 名从左到右排列，带金银铜头像框；下方列表显示第 4 名起的 4 条。只负责显示。
 */
const props = defineProps<RankingProps>()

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

const rows = computed(() => props.entries.slice(3, 7))
</script>

<template>
  <section class="ranking">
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

    <ol class="rows">
      <li v-for="entry in rows" :key="entry.id" class="row">
        <span class="row-glow" aria-hidden="true" />
        <img class="row-bar" :src="rowBar" alt="" />
        <span class="row-rank">{{ entry.rank }}</span>
        <img class="row-avatar" :src="entry.avatar" alt="" />
        <span class="row-name">{{ entry.name }}</span>
        <span class="row-amount">{{ entry.amount }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.ranking {
  position: relative;
  height: 473px;
  margin-top: 10px;
}

.ranking img {
  position: absolute;
  pointer-events: none;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ===== 背景与标题 ===== */
.panel {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 400px;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    var(--ep-color-ranking-bg-start),
    var(--ep-color-ranking-bg-end)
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

.ranking .title-icon {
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

/* ===== 第 4 名起的列表 ===== */
.rows {
  position: absolute;
  top: 298px;
  left: 31px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 343px;
}

.row {
  position: relative;
  height: 40px;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

.row > span {
  position: absolute;
}

/* 名次后方向左渐隐的高亮 */
.row-glow {
  top: 6px;
  left: 0;
  width: 83px;
  height: 30px;
  background: linear-gradient(
    270deg,
    var(--ep-color-ranking-row-highlight) 25%,
    transparent
  );
}

.row-bar {
  top: 6px;
  left: 68px;
  width: 270.937px;
  height: 30px;
}

.row-rank {
  top: 12px;
  left: 29px;
  color: var(--ep-color-text-highlight);
  font-weight: var(--ep-font-weight-medium);
}

.row-avatar {
  top: 0;
  left: 52px;
  width: 40px;
  height: 40px;
  border-radius: var(--ep-border-radius-surface-small);
  object-fit: cover;
}

.row-name {
  top: 12px;
  left: 108px;
  max-width: 150px;
  overflow: hidden;
  color: var(--ep-color-text-weak);
  font-weight: var(--ep-font-weight-regular);
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 金额右对齐到设计稿上 232.00 的右端（308） */
.row-amount {
  top: 12px;
  right: 35px;
  color: var(--ep-color-text-success);
  font-weight: var(--ep-font-weight-medium);
  white-space: nowrap;
}
</style>
