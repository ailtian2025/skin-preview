<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import IconSpeaker from '@/components/icons/IconSpeaker.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import type { NoticeBarEmits, NoticeBarProps } from './types'

/**
 * 公告与搜索 · 样式 1（Figma：首页「公告+搜索」，366 × 36）。
 * 左侧公告条：喇叭图标 + 逐条向上滚动的播报 + 右侧数量；右侧搜索按钮。
 * 系统开启「减少动态效果」时直接切换不做动画。只负责显示：点击公告条发出 open，点击搜索发出 search。
 */
const props = withDefaults(defineProps<NoticeBarProps>(), { count: undefined, interval: 3000 })

const emit = defineEmits<NoticeBarEmits>()

const index = ref(0)
const current = computed(() => props.messages[index.value % Math.max(props.messages.length, 1)])
let timer: number | undefined

function start() {
  window.clearInterval(timer)
  index.value = 0
  if (props.messages.length < 2 || props.interval <= 0) return
  timer = window.setInterval(() => {
    if (!document.hidden) index.value = (index.value + 1) % props.messages.length
  }, props.interval)
}

onMounted(start)
onBeforeUnmount(() => window.clearInterval(timer))
watch(() => [props.messages, props.interval], start)
</script>

<template>
  <section class="notice-bar">
    <button type="button" class="notice" :aria-label="noticeLabel" @click="emit('open')">
      <IconSpeaker class="notice-icon" />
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
  margin: 10px 12px 0;
}

button {
  padding: 0;
  border: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.notice {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 36px;
  padding: 0 6px 0 7px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-surface-raised-l1);
  text-align: left;
}

.notice-icon {
  flex: none;
  font-size: 20px;
  color: var(--ep-color-icon-brand-secondary);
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
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-regular);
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

.count {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 26px;
  color: var(--ep-color-text-highlight);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
}

.search {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--ep-color-border-brand-light);
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-body-default);
  color: var(--ep-color-icon-default);
}

.search-icon {
  font-size: 24px;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
