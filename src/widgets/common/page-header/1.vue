<script setup lang="ts">
import IconMenu from '@/components/icons/IconMenu.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import type { PageHeaderEmits, PageHeaderProps } from './types'

/**
 * 内页顶栏 · 样式 1（Figma：活动页「头部」，390 × 50）。
 * 左边菜单按钮、中间品牌 logo、右边语言按钮；用于底部导航除首页以外的子页。
 */
defineProps<PageHeaderProps>()
const emit = defineEmits<PageHeaderEmits>()
</script>

<template>
  <nav class="page-header">
    <button type="button" class="menu" :aria-label="menuLabel" @click="emit('menu')">
      <IconMenu class="menu-icon" />
    </button>
    <div class="brand">
      <span class="brand-mark">
        <img class="brand-mark-image" :src="brandMark" alt="" />
      </span>
      <span class="brand-text">
        <span class="brand-name">{{ brandName }}</span>
        <span v-if="brandTagline" class="brand-tagline">{{ brandTagline }}</span>
      </span>
    </div>
    <button
      type="button"
      class="language"
      :aria-label="languageLabel"
      :title="languageLabel"
      @click="emit('language')"
    >
      <IconGlobe class="language-icon" />
    </button>
  </nav>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.page-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding-right: 4px;
  background: var(--ep-color-background-fill-top-nav-primary);
  box-shadow: 0 4px 28.4px 0 var(--ep-neutral-black-black-10);
  -webkit-tap-highlight-color: transparent;
}

button {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-icon-default);
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}

.menu {
  width: 50px;
}

.menu-icon {
  font-size: 34px;
}

.language {
  width: 34px;
}

.language-icon {
  font-size: 18px;
}

/* 品牌 logo 居中，不受两侧按钮宽度影响 */
.brand {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  padding: 2.571px 5.143px;
  transform: translate(-50%, -50%);
  pointer-events: none;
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
  font-family: 'Kodchasan', var(--ep-font-family);
  color: var(--ep-color-text-default);
  white-space: nowrap;
}

/* 全局样式给每个元素都设了字重，字重写在每一行上 */
.brand-name,
.brand-tagline {
  font-weight: var(--ep-font-weight-bold);
}

.brand-name {
  font-size: 12.857px;
  line-height: 12.857px;
}

.brand-tagline {
  font-size: 7.714px;
  line-height: 10.286px;
}
</style>
