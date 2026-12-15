<script setup lang="ts">
import { nextTick, onBeforeUnmount, useTemplateRef, watch } from 'vue'
import IconClose from '@/components/icons/IconClose.vue'
import type { DrawerEmits, DrawerProps } from './types'

/**
 * 抽屉 · 样式 1：从左侧或右侧（layout）滑出的面板，盖在半透明遮罩上，宽度为容器的 width%；
 * 顶部是关闭按钮和品牌 logo，下方是插槽内容（超出时在面板内滚动）。
 * 根元素铺满使用方提供的定位容器；关闭时隐藏且不响应点击，不挡住下面的页面。
 * 打开后把焦点移到面板上，按 Esc 发出 close；关闭后焦点还给打开前的元素。
 * 打开状态下挂载（如左侧面板的缩略图）时只显示，不抢焦点、不监听 Esc。
 */
const props = withDefaults(defineProps<DrawerProps>(), { layout: 'left', width: 100 })

const emit = defineEmits<DrawerEmits>()

const panelRef = useTemplateRef<HTMLElement>('panel')

/** 打开前获得焦点的元素（通常是菜单按钮），关闭后把焦点还给它 */
let returnFocus: HTMLElement | null = null

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      document.addEventListener('keydown', onKeyDown)
      void nextTick(() => panelRef.value?.focus({ preventScroll: true }))
    } else {
      document.removeEventListener('keydown', onKeyDown)
      returnFocus?.focus({ preventScroll: true })
      returnFocus = null
    }
  },
)

onBeforeUnmount(() => document.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <div class="drawer" :class="[`is-${layout}`, { 'is-open': open }]">
    <!-- 遮罩上的滚轮和触摸滑动不传给下面的页面 -->
    <div class="mask" @click="emit('close')" @wheel.prevent @touchmove.prevent />
    <section
      ref="panel"
      class="panel"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      tabindex="-1"
      :style="{ width: `${width}%` }"
    >
      <header class="header">
        <button type="button" class="close" :aria-label="closeLabel" @click="emit('close')">
          <IconClose class="close-icon" />
        </button>
        <div v-if="brandMark && brandName" class="brand">
          <span class="brand-mark">
            <img class="brand-mark-image" :src="brandMark" alt="" />
          </span>
          <span class="brand-text">
            <span class="brand-name">{{ brandName }}</span>
            <span v-if="brandTagline" class="brand-tagline">{{ brandTagline }}</span>
          </span>
        </div>
      </header>
      <div class="body">
        <slot />
      </div>
    </section>
  </div>
</template>

<style scoped lang="less">
@duration: 0.25s;

.drawer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  /* 关闭时不挡住页面：等收起动画结束后再隐藏 */
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s linear @duration;

  &.is-open {
    visibility: visible;
    pointer-events: auto;
    transition: none;
  }
}

.mask {
  position: absolute;
  inset: 0;
  background: var(--ep-neutral-black-black-60);
  opacity: 0;
  transition: opacity @duration ease;

  .is-open & {
    opacity: 1;
  }
}

.panel {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  background: var(--ep-color-background-fill-body-default);
  color: var(--ep-color-text-default);
  outline: none;
  /* 独立的层叠上下文：内容里 z-index 为负的装饰（如光晕）画在面板底色之上 */
  isolation: isolate;
  transition: transform @duration ease;

  /* 宽度由 width 决定（行内样式，百分比）；关闭时移到容器外侧 */
  .is-left & {
    left: 0;
    box-shadow: 4px 0 16px var(--ep-neutral-black-black-30);
    transform: translateX(-100%);
  }

  .is-right & {
    right: 0;
    box-shadow: -4px 0 16px var(--ep-neutral-black-black-30);
    transform: translateX(100%);
  }

  .is-open & {
    transform: none;
  }
}

/* 顶部（Figma「侧边栏」顶部）：左边关闭按钮，右边品牌 logo；不随内容滚动 */
.header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 18px 15px 7px;
}

.close {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--ep-border-radius-xl);
  background: var(--ep-color-background-fill-surface-raised-l2);
  color: var(--ep-color-icon-default);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}

.close-icon {
  font-size: 12px;
}

/* 品牌 logo：图形 + 两行字标 */
.brand {
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 2.571px 5.143px;
  overflow: hidden;
}

.brand-mark {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30.857px;
  height: 30.857px;
}

.brand-mark-image {
  width: 20.571px;
  height: 27px;
  transform: translate(-0.43px, -1.07px);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  font-family: 'Kodchasan', var(--ep-font-family);
  font-weight: var(--ep-font-weight-bold);
  color: var(--ep-color-text-default);
  white-space: nowrap;
}

.brand-name {
  font-size: 12.857px;
  line-height: 12.857px;
}

.brand-tagline {
  font-size: 7.714px;
  line-height: 10.286px;
}

/*
 * 内容超出时在面板内滚动，滚到头也不带动下面的页面。
 * 纵向排列：内容不满一屏时，插槽内容可以用 flex: 1 撑满剩余高度（如把最后一个模块推到底部）
 */
.body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  padding-top: 18px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

@media (prefers-reduced-motion: reduce) {
  .drawer,
  .mask,
  .panel {
    transition-duration: 0s;
  }
}
</style>
