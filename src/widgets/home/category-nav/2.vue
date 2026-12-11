<script setup lang="ts">
import tab1 from './assets/slant-tab-1.webp'
import tab2 from './assets/slant-tab-2.webp'
import tab3 from './assets/slant-tab-3.webp'
import tab4 from './assets/slant-tab-4.webp'
import type { CategoryNavEmits, CategoryNavProps } from './types'

/**
 * 分类导航 · 样式 2 横条式（金辉绿设计稿「Frame 1410103054」，390 × 91）。
 * 深色通栏上一行卡片，超出宽度时左右滑动：
 * - layout 为 tab（游戏分类，「首页全尺寸-游戏类型」`4009:25667`）：斜切标签 96 × 42，相邻叠 3，
 *   名称在左、插图（icon）在右，底色按位置依次为红、橙、绿、蓝（底图为固定配色，各主题相同）；
 * - layout 为 tile（厂商分类，「首页全尺寸-厂商类型」`4036:26828`）：直角卡片 120 × 52，间距 12，
 *   背景图（image）铺满，左侧居中放标志（logo），没有标志时显示名称；没有背景图时用表面色底，插图放在右侧。
 * 只负责显示：点击发出 select。
 */
withDefaults(defineProps<CategoryNavProps>(), { layout: 'tile' })

const TABS = [tab1, tab2, tab3, tab4]

const emit = defineEmits<CategoryNavEmits>()
</script>

<template>
  <nav class="category-nav" :class="`is-${layout}`">
    <div v-if="layout === 'tab'" class="track">
      <button
        v-for="(item, index) in items"
        :key="item.key"
        type="button"
        class="tab"
        :class="{ 'is-first': index === 0 }"
        @click="emit('select', item.key)"
      >
        <img class="tab-bg" :src="TABS[index % TABS.length]" alt="" />
        <span class="tab-label">{{ item.label }}</span>
        <img class="tab-art" :src="item.icon" alt="" />
      </button>
    </div>

    <div v-else class="track tiles">
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        class="card"
        :aria-label="item.logo ? item.label : undefined"
        @click="emit('select', item.key)"
      >
        <img v-if="item.image" class="image" :src="item.image" alt="" />
        <img v-else class="art" :src="item.icon" alt="" />
        <img v-if="item.logo" class="logo" :src="item.logo" alt="" />
        <span v-else class="name">{{ item.label }}</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.category-nav {
  padding: 19px 0 20px;
  background: var(--ep-color-background-fill-surface-lowered);
}

/* 斜切标签高 42，在 91 高的通栏中距顶 23 */
.category-nav.is-tab {
  padding: 23px 0 26px;
}

button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.track {
  display: flex;
  padding: 0 12px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

/* ===== 斜切标签（layout: tab） ===== */
/* 相邻标签的斜边互相叠 3 */
.tab {
  position: relative;
  flex: none;
  width: 96px;
  height: 42px;
  scroll-snap-align: start;
  scroll-margin-left: 12px;
}

.tab + .tab {
  margin-left: -3px;
}

.tab-bg {
  position: absolute;
  inset: 0;
  width: 96px;
  height: 42px;
  pointer-events: none;
}

/* 名称在左侧；放不下时均衡地折成两行，单个长词可以被右侧插图压住一部分（与设计稿一致） */
.tab-label {
  position: absolute;
  top: 50%;
  left: 14px;
  display: -webkit-box;
  max-width: 52px;
  text-wrap: balance;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.2;
  text-align: left;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  transform: translateY(-50%);
}

.is-first .tab-label {
  left: 8px;
}

.tab-art {
  position: absolute;
  top: 0;
  right: 0;
  width: 42px;
  height: 42px;
  pointer-events: none;
}

.tab:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}

/* ===== 直角卡片（layout: tile） ===== */
.tiles {
  gap: 12px;
}

.card {
  position: relative;
  flex: none;
  width: 120px;
  height: 52px;
  padding: 0;
  overflow: hidden;
  background: var(--ep-color-background-fill-surface-raised-l2);
  scroll-snap-align: start;
  scroll-margin-left: 12px;
}

.image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
}

/* 没有背景图时，分类的插图放在右侧 */
.art {
  position: absolute;
  top: 50%;
  right: 6px;
  width: 42px;
  height: 42px;
  transform: translateY(-50%);
  pointer-events: none;
}

.logo {
  position: absolute;
  top: 50%;
  left: 8px;
  width: 32px;
  height: 32px;
  transform: translateY(-50%);
  pointer-events: none;
}

.name {
  position: absolute;
  top: 50%;
  left: 8px;
  display: -webkit-box;
  max-width: 64px;
  overflow: hidden;
  color: var(--ep-color-text-highlight-white);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  transform: translateY(-50%);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  pointer-events: none;
}

.card:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
