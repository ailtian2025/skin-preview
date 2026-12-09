<script setup lang="ts">
import { computed, type Component } from 'vue'

/**
 * 底部导航栏（Figma：tab bar / module/tab-bar 底部导航）。
 * 两侧为普通导航项，中间为凸起的圆形按钮；导航栏背景是带中间凸起的异形底板。
 * 只负责显示：选中项由 active 传入，点击时发出 select 事件，由上层决定如何跳转。
 */
export interface TabBarItem {
  key: string
  label: string
  /** 未选中图标（线框） */
  icon: Component
  /** 选中图标（实心） */
  activeIcon: Component
}

export interface TabBarCenterItem {
  key: string
  /** 中间按钮不显示文字，label 用作无障碍名称 */
  label: string
  icon: Component
}

const props = defineProps<{
  /** 两侧的导航项，前一半在左侧、后一半在右侧 */
  items: ReadonlyArray<TabBarItem>
  center: TabBarCenterItem
  active: string
}>()

const emit = defineEmits<{
  select: [key: string]
}>()

const half = computed(() => Math.ceil(props.items.length / 2))
const leftItems = computed(() => props.items.slice(0, half.value))
const rightItems = computed(() => props.items.slice(half.value))
</script>

<template>
  <nav class="tab-bar">
    <!-- 装饰/导航底：圆角底板 + 中间凸起，颜色跟随主题 -->
    <svg
      class="backdrop"
      viewBox="0 0 390 67"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="195.478" cy="28.275" r="28.275" />
      <path
        d="M158.184 13.1626C167.934 12.7726 173.865 9.83135 175.49 8.2876L172.078 25.8376C163.384 21.8563 148.434 13.5526 158.184 13.1626Z"
      />
      <path
        d="M232.772 13.1626C223.022 12.7726 217.091 9.83135 215.466 8.2876L218.878 25.8376C227.572 21.8563 242.522 13.5526 232.772 13.1626Z"
      />
      <path
        d="M0 21.75C0 16.3652 4.36522 12 9.75 12H380.25C385.635 12 390 16.3652 390 21.75V67H0V21.75Z"
      />
    </svg>

    <div class="tabs">
      <div class="group">
        <button
          v-for="item in leftItems"
          :key="item.key"
          type="button"
          class="tab"
          :class="{ 'is-active': item.key === active }"
          :aria-current="item.key === active ? 'page' : undefined"
          @click="emit('select', item.key)"
        >
          <component :is="item.key === active ? item.activeIcon : item.icon" class="icon" />
          <span class="label">{{ item.label }}</span>
        </button>
      </div>

      <button
        type="button"
        class="center"
        :aria-label="center.label"
        :aria-current="center.key === active ? 'page' : undefined"
        @click="emit('select', center.key)"
      >
        <component :is="center.icon" class="center-icon" />
      </button>

      <div class="group">
        <button
          v-for="item in rightItems"
          :key="item.key"
          type="button"
          class="tab"
          :class="{ 'is-active': item.key === active }"
          :aria-current="item.key === active ? 'page' : undefined"
          @click="emit('select', item.key)"
        >
          <component :is="item.key === active ? item.activeIcon : item.icon" class="icon" />
          <span class="label">{{ item.label }}</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/*
 * 尺寸按 Figma 设计稿（390 × 67）书写，构建时换算为 rem 随屏幕缩放。
 * 底板顶部 12px 是透明的凸起区域，页面内容会从凸起两侧透出。
 */
.tab-bar {
  position: relative;
  height: calc(67px + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  color: var(--ep-color-background-fill-foot-bar);
  -webkit-tap-highlight-color: transparent;
}

.backdrop {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 67px;
}

/* 底部安全区（iPhone 横条）用同色补齐 */
.tab-bar::after {
  content: '';
  position: absolute;
  top: 66px;
  right: 0;
  bottom: 0;
  left: 0;
  background: currentColor;
}

.tabs {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  height: 100%;
  padding: 19px 10px 0;
}

.group {
  display: flex;
  gap: 14px;
}

.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 58px;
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
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  color: var(--ep-color-text-navigation-default);
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tab.is-active .label {
  color: var(--ep-color-text-navigation-selected);
}

/* 装饰/中间圆：主色渐变 + 底部高光描边 */
.center {
  position: absolute;
  top: 9px;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 50%;
  background:
    var(--ep-dynamic-primary) padding-box,
    linear-gradient(0deg, var(--ep-color-border-highlight), transparent) border-box;
  transform: translateX(-50%);
  cursor: pointer;
}

.center-icon {
  font-size: 26px;
  color: var(--ep-color-background-fill-foot-bar);
}

.tab:focus-visible,
.center:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
