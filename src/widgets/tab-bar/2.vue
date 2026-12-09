<script setup lang="ts">
import { computed } from 'vue'
import type { TabBarEmits, TabBarProps } from './types'

/**
 * 底部导航栏 · 样式 2：平铺式，所有导航项等宽排成一行，中间项与其他项样式相同。
 * 只负责显示：选中项由 active 传入，点击时发出 select 事件，由上层决定如何跳转。
 */
const props = defineProps<TabBarProps>()

const emit = defineEmits<TabBarEmits>()

const half = computed(() => Math.ceil(props.items.length / 2))

// 中间项插回列表中间，按普通导航项显示；它没有单独的选中图标，选中时只改变颜色
const tabs = computed(() => [
  ...props.items.slice(0, half.value),
  { ...props.center, activeIcon: props.center.icon },
  ...props.items.slice(half.value),
])
</script>

<template>
  <nav class="tab-bar">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      type="button"
      class="tab"
      :class="{ 'is-active': tab.key === active }"
      :aria-current="tab.key === active ? 'page' : undefined"
      @click="emit('select', tab.key)"
    >
      <component :is="tab.key === active ? tab.activeIcon : tab.icon" class="icon" />
      <span class="label">{{ tab.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.tab-bar {
  display: flex;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-foot-bar);
  -webkit-tap-highlight-color: transparent;
}

.tab {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 0;
  height: 56px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

.icon {
  font-size: 24px;
  color: var(--ep-color-icon-navigation-default);
}

.tab.is-active .icon {
  color: var(--ep-color-icon-navigation-selected);
}

.label {
  max-width: 100%;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
  color: var(--ep-color-text-navigation-default);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tab.is-active .label {
  color: var(--ep-color-text-navigation-selected);
}

.tab:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
