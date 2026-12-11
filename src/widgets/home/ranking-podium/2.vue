<script setup lang="ts">
import { computed } from 'vue'
import rays from './assets/rays.webp'
import star from './assets/star.svg'
import blocks from './assets/blocks.webp'
import badgeFrame1 from './assets/badge-frame-1.webp'
import badgeFrame2 from './assets/badge-frame-2.webp'
import badgeFrame3 from './assets/badge-frame-3.webp'
import type { RankingPodiumProps } from './types'

/**
 * 排行榜前三名 · 样式 2 方块式（金辉绿设计稿「rank」`4036:26050` 的上半部分，390 × 353）。
 * 标题栏：居中标题，两侧星形；下方放射光（滤色叠加）和 2nd / 1st / 3rd 方块领奖台，
 * 方块上方是带名次角标的头像框、用户名和金额。只负责显示。
 * 方块、头像框、放射光是固定配色的切图（各主题相同），方块向下渐隐到透明，接在任何底色上都不留边。
 */
const props = defineProps<RankingPodiumProps>()

/** 领奖台从左到右是第 2、1、3 名；place 决定位置和头像框 */
const PODIUM = [
  { index: 1, place: 2, frame: badgeFrame2 },
  { index: 0, place: 1, frame: badgeFrame1 },
  { index: 2, place: 3, frame: badgeFrame3 },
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
    <img class="rays" :src="rays" alt="" />

    <div class="header">
      <span class="glow-line" aria-hidden="true"></span>
      <h2 class="title">
        <img class="star" :src="star" alt="" />
        <span class="title-text">{{ title }}</span>
        <img class="star" :src="star" alt="" />
      </h2>
    </div>

    <img class="blocks" :src="blocks" alt="" />

    <ol class="podium">
      <li
        v-for="{ entry, place, frame } in podium"
        :key="entry.id"
        class="podium-item"
        :class="`place-${place}`"
      >
        <span class="avatar-box">
          <img class="avatar" :src="entry.avatar" alt="" />
          <img class="frame" :src="frame" alt="" />
        </span>
        <span class="name">{{ entry.name }}</span>
        <span class="amount">{{ entry.amount }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 高度到方块底部（设计稿 353），下半部分由 home/ranking-list 接着画，底色相同 */
.ranking-podium {
  position: relative;
  height: 353px;
  margin-top: 14px;
  overflow: hidden;
  isolation: isolate;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.ranking-podium img {
  position: absolute;
  pointer-events: none;
  user-select: none;
}

/* 放射光：以滤色叠加在底色上 */
.rays {
  top: 0;
  left: 0;
  width: 390px;
  height: 267px;
  mix-blend-mode: screen;
}

/* ===== 标题栏 ===== */
.header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50px;
  border-bottom: 1px solid var(--ep-color-border-default);
}

/* 标题上方一条两端渐隐的主色细线 */
.glow-line {
  position: absolute;
  top: 0;
  left: 146px;
  width: 104px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ep-color-background-fill-glow-primary-opacity-100),
    transparent
  );
}

.title {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 7px;
  max-width: 340px;
  margin: 0;
  transform: translate(-50%, calc(-50% + 0.5px));
}

.ranking-podium .star {
  position: static;
  flex: none;
  width: 8.815px;
  height: 8.426px;
}

.title-text {
  overflow: hidden;
  color: var(--ep-color-text-success);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ===== 领奖台 ===== */
.blocks {
  top: 197px;
  left: 30px;
  width: 335px;
  height: 156px;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 头像在上，下面是用户名和金额，整列水平居中在对应方块上方 */
.podium-item {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100px;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-align: center;
}

.place-1 {
  top: 93px;
  left: 149.5px;
}

.place-2 {
  top: 135px;
  left: 21px;
}

.place-3 {
  top: 140px;
  left: 268px;
}

.avatar-box {
  position: relative;
  flex: none;
  width: 66px;
  height: 66px;
  margin-bottom: 3px;
}

.avatar {
  top: 3px;
  left: 3px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

/* 头像框切图四周各留了 4 的余量（含名次角标） */
.frame {
  top: -4px;
  left: -4px;
  width: 74px;
  height: 74px;
}

.name,
.amount {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.name {
  color: var(--ep-color-text-default);
}

.amount {
  color: var(--ep-color-text-warning);
}
</style>
