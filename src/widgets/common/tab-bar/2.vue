<script setup lang="ts">
import { computed } from 'vue'
import type { TabBarEmits, TabBarProps } from './types'

/**
 * 底部导航栏 · 样式 2：插画式（Figma：金辉绿「tab bar」，390 × 66）。
 * 所有导航项等宽（78）排成一行，中间项与其他项样式相同；图标用导航项的插画图片（image / activeImage），
 * 没有图片时退回线框图标。选中项的图标缩小后放进带描边和底部光晕的方块里，文字加粗。
 * 只负责显示：选中项由 active 传入，点击时发出 select 事件，由上层决定如何跳转。
 */
const props = defineProps<TabBarProps>()

const emit = defineEmits<TabBarEmits>()

const half = computed(() => Math.ceil(props.items.length / 2))

// 中间项插回列表中间，按普通导航项显示；它没有单独的选中线框图标，选中时沿用 icon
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
      <span v-if="tab.key === active" class="tile" aria-hidden="true" />
      <img
        v-if="tab.image"
        class="icon"
        :src="tab.key === active ? (tab.activeImage ?? tab.image) : tab.image"
        alt=""
      />
      <component
        :is="tab.key === active ? tab.activeIcon : tab.icon"
        v-else
        class="icon icon-vector"
      />
      <span class="label">{{ tab.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放；描边保持 1px 细线 */
/* 栏高 66：导航项高 56，上下各留 5；底部再加上安全区 */
.tab-bar {
  display: flex;
  justify-content: center;
  padding: 5px 0 calc(5px + env(safe-area-inset-bottom));
  background: var(--ep-color-background-fill-surface-raised-l2);
  -webkit-tap-highlight-color: transparent;
}

.tab {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  max-width: 78px;
  height: 56px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

/* 选中项的方块：34 × 34（含 1px 描边），底部中心向上扩散的主色光晕叠在底色上 */
.tile {
  position: absolute;
  top: 1px;
  left: 50%;
  box-sizing: border-box;
  width: 34px;
  height: 34px;
  border: 1px solid var(--ep-color-tab-bar-active-border);
  border-radius: var(--ep-border-radius-s);
  background:
    radial-gradient(
      circle 33.5px at 50% 106%,
      var(--ep-color-tab-bar-active-glow-start),
      var(--ep-color-tab-bar-active-glow-end)
    ),
    var(--ep-color-background-fill-surface-raised-l2);
  background-origin: border-box;
  box-shadow: 0 4px 7.8px var(--ep-color-tab-bar-active-shadow);
  transform: translateX(-50%);
}

/* 插画图标：未选中 34 × 34；选中时缩小到 26 × 26，放在方块中间 */
.icon {
  position: absolute;
  top: 1.5px;
  left: 50%;
  width: 34px;
  height: 34px;
  transform: translateX(-50%);
  pointer-events: none;
}

.tab.is-active .icon {
  top: 5.5px;
  width: 26px;
  height: 26px;
}

/* 没有插画时的线框图标：24 号，颜色跟随导航状态 */
.icon-vector,
.tab.is-active .icon-vector {
  top: 6px;
  width: auto;
  height: auto;
  font-size: 24px;
  color: var(--ep-color-icon-navigation-default);
}

.tab.is-active .icon-vector {
  color: var(--ep-color-icon-navigation-selected);
}

.label {
  position: absolute;
  top: 37px;
  right: 2px;
  left: 2px;
  overflow: hidden;
  color: var(--ep-color-text-navigation-default);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tab.is-active .label {
  top: 38px;
  color: var(--ep-color-text-navigation-selected);
  font-weight: var(--ep-font-weight-bold);
}

.tab:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
