<script setup lang="ts">
import type { DrawerSocialBarEmits, DrawerSocialBarProps } from './types'

/**
 * 抽屉社交账号栏 · 样式 2（金辉绿 Figma：侧边栏的「SUPORTE ONLINE」一栏）。
 * 一条直角的栏：左边是在线客服入口（图标只取形状，按品牌辅色着色），右边是一排小的社交图标。
 * 紧跟在上一个模块后面，不沉到抽屉底部。
 */
defineProps<DrawerSocialBarProps>()
const emit = defineEmits<DrawerSocialBarEmits>()

// 小图标会被内联成 data URL（含单引号），url() 里必须加双引号，否则整条样式无效
const maskOf = (icon: string) => ({ maskImage: `url("${icon}")` })
</script>

<template>
  <section class="drawer-social-bar">
    <button v-if="supportLabel" type="button" class="support" @click="emit('support')">
      <span
        v-if="supportIcon"
        class="support-icon"
        :style="maskOf(supportIcon)"
        aria-hidden="true"
      />
      <span class="support-label">{{ supportLabel }}</span>
    </button>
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
  display: flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  margin: 0 12px 20px;
  padding: 0 9px 0 10px;
  background: var(--ep-color-background-fill-surface-raised-l2);
}

button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

.support {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 100%;
  color: var(--ep-color-text-default);
}

.support-icon {
  flex: none;
  width: 24px;
  height: 24px;
  background: var(--ep-color-icon-brand-secondary);
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}

.support-label {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 社交图标靠右；没有客服入口时居中 */
.socials {
  display: flex;
  flex: none;
  gap: 7.042px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;

  &:only-child {
    margin: 0 auto;
  }
}

.social {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: var(--ep-border-radius-infinity);
}

.social-icon {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
