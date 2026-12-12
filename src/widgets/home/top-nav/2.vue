<script setup lang="ts">
import IconMenu from '@/components/icons/IconMenu.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import type { TopNavEmits, TopNavProps } from './types'

/**
 * 顶部导航栏 · 样式 2 居中式（金辉绿设计稿「头部」，390 × 50）。
 * 菜单按钮在左、品牌 logo 居中（下方衬一圈主色光晕）、语言按钮在右。
 * 这一样式不显示登录 / 注册 / 余额（设计稿把账户信息放在页面下方），相关 props 和事件保留以便与其他样式互换。
 * 只负责显示：所有点击都通过事件交给上层。
 */
defineProps<TopNavProps>()

const emit = defineEmits<TopNavEmits>()
</script>

<template>
  <nav class="top-nav">
    <!-- 光晕：顶部一条渐隐细线 + logo 下方的模糊椭圆和发光横线 -->
    <span class="glow" aria-hidden="true">
      <span class="glow-line"></span>
      <span class="glow-halo"></span>
      <span class="glow-beam"></span>
    </span>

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

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.top-nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding-right: 4px;
  overflow: hidden;
  background: var(--ep-color-background-fill-top-nav-primary);
  box-shadow: 0 4px 28.4px var(--ep-neutral-black-black-10);
  -webkit-tap-highlight-color: transparent;
}

/* ===== 光晕 ===== */
.glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.glow > span {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.glow-line {
  top: 0;
  width: 104px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ep-color-background-fill-glow-primary-opacity-100),
    transparent
  );
}

.glow-halo {
  top: 18px;
  width: 115px;
  height: 10px;
  border-radius: 50%;
  background: var(--ep-color-background-fill-glow-primary-opacity-100);
  filter: blur(15.05px);
}

.glow-beam {
  top: 27px;
  width: 205px;
  height: 1px;
  border-radius: 50%;
  background: var(--ep-color-background-fill-glow-primary-opacity-100);
  filter: blur(5.85px);
}

button {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-icon-default);
  font: inherit;
  cursor: pointer;
}

/* ===== 菜单 ===== */
.menu {
  width: 50px;
  height: 50px;
}

.menu-icon {
  font-size: 34px;
}

/* ===== 品牌 logo：居中，图形 + 两行字标 ===== */
.brand {
  position: absolute;
  top: 7px;
  left: 50%;
  display: flex;
  align-items: center;
  padding: 2.571px 5.143px;
  overflow: hidden;
  transform: translateX(-50%);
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

/* ===== 语言 ===== */
.language {
  width: 34px;
  height: 50px;
}

/* 设计稿中图标比垂直居中低 1px（50 高的按钮内 top 17） */
.language-icon {
  font-size: 18px;
  transform: translateY(1px);
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: -2px;
}
</style>
