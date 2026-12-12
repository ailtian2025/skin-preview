<script setup lang="ts">
import { computed } from 'vue'
import rowBar from './assets/row-bar.svg'
import type { RankingListProps } from './types'

/**
 * 排行榜名次列表 · 样式 1（Figma：首页「排行榜」的下半部分，390 × 175）。
 * 第 4 名起的名次，按设计稿显示前 4 条。只负责显示。
 * 背景接着前三名 home/ranking-podium 的渐变往下画，两者上下相接时连成一块。
 */
const props = defineProps<RankingListProps>()

const rows = computed(() => props.entries.slice(0, 4))
</script>

<template>
  <section class="ranking-list">
    <span class="panel" aria-hidden="true" />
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
.ranking-list {
  position: relative;
  padding-left: 31px;
  overflow: hidden;
}

/*
 * 背景：与 home/ranking-podium 同一条渐变（整个排行榜高 400），上移 298 只露出下半截，
 * 两者上下相接时颜色连续；渐变以下是页面底色
 */
.panel {
  position: absolute;
  top: -298px;
  left: 0;
  width: 100%;
  height: 400px;
  background: linear-gradient(
    180deg,
    var(--ep-color-background-fill-surface-raised-l2),
    var(--ep-color-background-fill-surface-lowered)
  );
}

.rows {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 343px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  position: relative;
  height: 40px;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

.row > span,
.row > img {
  position: absolute;
}

.row > img {
  pointer-events: none;
}

/* 名次后方向左渐隐的高亮 */
.row-glow {
  top: 6px;
  left: 0;
  width: 83px;
  height: 30px;
  background: linear-gradient(
    270deg,
    var(--ep-color-background-fill-active-primary) 25%,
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
