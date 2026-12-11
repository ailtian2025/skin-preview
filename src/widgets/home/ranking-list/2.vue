<script setup lang="ts">
import { computed } from 'vue'
import type { RankingListProps } from './types'

/**
 * 排行榜名次列表 · 样式 2 表格式（金辉绿设计稿「rank」`4036:26050` 的下半部分，390 × 285）。
 * 表头（名次 / 用户 / 金额）+ 第 4 名起的名次，按设计稿显示前 5 条，每行高 48。只负责显示。
 * 底色与前三名 home/ranking-podium 样式 2 相同，两者上下相接时连成一块。
 */
const props = defineProps<RankingListProps>()

const rows = computed(() => props.entries.slice(0, 5))
</script>

<template>
  <section class="ranking-list">
    <div v-if="headers" class="head">
      <span class="head-rank">{{ headers.rank }}</span>
      <span class="head-user">{{ headers.user }}</span>
      <span class="head-amount">{{ headers.amount }}</span>
    </div>
    <ol class="rows">
      <li v-for="entry in rows" :key="entry.id" class="row">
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
  padding: 10px 12px 13.45px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

/* ===== 表头 ===== */
.head {
  position: relative;
  height: 18px;
  margin-bottom: 3.55px;
  color: var(--ep-color-text-weakest);
  font-weight: var(--ep-font-weight-medium);
  white-space: nowrap;
}

.head > span {
  position: absolute;
  top: 0;
}

.head-rank {
  left: 16.25px;
}

/* 与用户名对齐 */
.head-user {
  left: 129px;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.head-amount {
  right: 6.53px;
}

/* ===== 名次 ===== */
.rows {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  position: relative;
  height: 48px;
}

.row > span,
.row > img {
  position: absolute;
}

.row > span {
  top: 50%;
  transform: translateY(-50%);
}

.row-rank {
  left: 19.75px;
  color: var(--ep-color-text-brand-primary);
  font-weight: var(--ep-font-weight-medium);
}

.row-avatar {
  top: 12px;
  left: 99px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  pointer-events: none;
}

.row-name {
  left: 129.68px;
  max-width: 160px;
  overflow: hidden;
  color: var(--ep-color-text-weak);
  font-weight: var(--ep-font-weight-regular);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-amount {
  right: 10px;
  color: var(--ep-color-text-default);
  font-weight: var(--ep-font-weight-medium);
  white-space: nowrap;
}
</style>
