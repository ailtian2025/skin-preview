<script setup lang="ts">
import type { Component } from 'vue'

/**
 * 底部导航栏：图标 + 文字的标签列表。
 * 只负责显示，选中项由 active 传入，点击时发出 select 事件，由上层决定如何跳转。
 */
export interface TabBarItem {
  key: string
  label: string
  icon: Component
}

defineProps<{
  items: ReadonlyArray<TabBarItem>
  active: string
}>()

const emit = defineEmits<{
  select: [key: string]
}>()
</script>

<template>
  <nav class="tab-bar">
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="tab"
      :class="{ 'is-active': item.key === active }"
      :aria-current="item.key === active ? 'page' : undefined"
      @click="emit('select', item.key)"
    >
      <component :is="item.icon" class="icon" />
      <span class="label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.tab-bar {
  display: flex;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-foot-bar);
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
  color: var(--ep-color-text-navigation-default);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.tab.is-active {
  color: var(--ep-color-text-navigation-selected);
}

.icon {
  font-size: 24px;
  color: var(--ep-color-icon-navigation-default);
}

.tab.is-active .icon {
  color: var(--ep-color-icon-navigation-selected);
}

.label {
  font-size: var(--ep-font-size-xs);
  line-height: 1;
}

.tab:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
