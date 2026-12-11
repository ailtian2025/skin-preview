<script setup lang="ts">
import IconSearch from '@/components/icons/IconSearch.vue'
import speaker from './assets/speaker.svg'
import { useTicker } from './parts/use-ticker'
import type { NoticeBarEmits, NoticeBarProps } from './types'

/**
 * 公告与搜索 · 样式 2 渐变式（金辉绿设计稿「公告+搜索」，366 × 40）。
 * 左侧公告条：渐变底 + 描边，彩色喇叭插画 + 逐条向上滚动的播报 + 红色圆形数量角标；右侧描边搜索按钮。
 * 系统开启「减少动态效果」时直接切换不做动画。只负责显示：点击公告条发出 open，点击搜索发出 search。
 */
const props = withDefaults(defineProps<NoticeBarProps>(), { count: undefined, interval: 3000 })

const emit = defineEmits<NoticeBarEmits>()

const { current } = useTicker(props)
</script>

<template>
  <section class="notice-bar">
    <button type="button" class="notice" :aria-label="noticeLabel" @click="emit('open')">
      <img class="notice-icon" :src="speaker" alt="" />
      <span class="ticker" aria-live="off">
        <Transition name="roll">
          <span v-if="current" :key="current.id" class="message">{{ current.text }}</span>
        </Transition>
      </span>
      <span v-if="count" class="count">{{ count }}</span>
    </button>

    <button type="button" class="search" :aria-label="searchLabel" @click="emit('search')">
      <IconSearch class="search-icon" />
    </button>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.notice-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 24px 12px 0;
}

button {
  padding: 0;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.notice {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 7.5px;
  min-width: 0;
  height: 40px;
  padding: 0 6px 0 10px;
  overflow: hidden;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-dynamic-secondary);
  text-align: left;
}

/* 插画为 23.48 × 23.59，放在设计稿 25 × 24 的图标位里 */
.notice-icon {
  flex: none;
  width: 23.477px;
  height: 23.593px;
  margin: 0 0.72px 0 0.8px;
}

/* 播报区：每条单行，超出省略；切换时旧的向上滑出、新的从下方滑入 */
.ticker {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  height: 21px;
  overflow: hidden;
}

.message {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: var(--ep-color-text-success);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: pre;
}

.roll-enter-active,
.roll-leave-active {
  transition:
    transform 0.4s ease,
    opacity 0.4s ease;
}

.roll-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.roll-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .roll-enter-active,
  .roll-leave-active {
    transition: none;
  }
}

/* 数量：红色圆形角标，数字较长时横向撑开 */
.count {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 26px;
  padding: 0 4px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-text-danger);
  color: var(--ep-color-text-inverse);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
}

.search {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-raised-l2);
  color: var(--ep-color-icon-brand-primary);
}

.search-icon {
  font-size: 24px;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
