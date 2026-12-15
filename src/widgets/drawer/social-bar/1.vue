<script setup lang="ts">
import type { DrawerSocialBarEmits, DrawerSocialBarProps } from './types'

/**
 * 抽屉社交账号栏 · 样式 1（Figma：侧边栏「底部分享」）。
 * 通栏底色，一排圆形社交图标居中；栏的上方透出一团主色光晕（在其他模块下面，被各模块的底色挡住；切图只取形状，按主题的主色着色）。
 * 作为最后一个模块时贴在抽屉底部（容器把最后一个模块撑满剩余高度，栏自己用 margin-top: auto 沉底）。
 * 不显示在线客服入口（supportLabel、supportIcon 只在样式 2 使用）。
 */
defineProps<DrawerSocialBarProps>()
const emit = defineEmits<DrawerSocialBarEmits>()
</script>

<template>
  <section class="drawer-social-bar">
    <div class="glow-area" aria-hidden="true">
      <span class="glow" />
    </div>
    <ul class="socials">
      <li v-for="item in socials" :key="item.key">
        <button
          type="button"
          class="social"
          :aria-label="item.name"
          @click="emit('select-social', item.key)"
        >
          <img class="social-icon" :src="item.icon" alt="" />
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-social-bar {
  position: relative;
  margin-top: auto;
  padding: 10px 0;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

/*
 * 光晕：设计稿中是横放的模糊椭圆，中心在栏顶下方 71.6、比水平中线偏右 9.3。
 * 放在 z-index: -1 的区域里，画在栏和其他模块的底色下面；区域到栏底为止并裁掉超出的部分，不会撑高滚动区域
 */
.glow-area {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  height: 220px;
  overflow: hidden;
  pointer-events: none;
}

.glow {
  position: absolute;
  top: -28.7px;
  left: calc(50% + 9.3px - 172.616px);
  width: 345.232px;
  height: 520.593px;
  background: var(--ep-color-background-fill-glow-primary-opacity-100);
  transform: rotate(90deg);
  mask-image: url('./assets/glow.svg');
  mask-size: 100% 100%;
}

.socials {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social {
  display: block;
  width: 40px;
  height: 40px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ep-border-radius-infinity);
  background: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

.social-icon {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
