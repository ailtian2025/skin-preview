<script setup lang="ts">
import type { DrawerLinkListEmits, DrawerLinkListProps } from './types'

/**
 * 抽屉快捷链接 · 样式 1（Figma：侧边栏「快捷检索」）。
 * 每个链接占一整行，左边图标、右边名称，名称过长时截断。图标只取形状，按品牌主色着色。
 */
defineProps<DrawerLinkListProps>()
const emit = defineEmits<DrawerLinkListEmits>()

// 小图标会被内联成 data URL（含单引号），url() 里必须加双引号，否则整条样式无效
const maskOf = (icon: string) => ({ maskImage: `url("${icon}")` })
</script>

<template>
  <ul class="drawer-link-list">
    <li v-for="link in links" :key="link.key">
      <button type="button" class="link" @click="emit('select', link.key)">
        <span class="icon" :style="maskOf(link.icon)" aria-hidden="true" />
        <span class="label">{{ link.label }}</span>
      </button>
    </li>
  </ul>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-link-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0 15px;
  list-style: none;
}

.link {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  margin: 0;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-weak);
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}

.icon {
  flex: none;
  width: 24px;
  height: 24px;
  background: var(--ep-color-icon-brand-primary);
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}

.label {
  min-width: 0;
  overflow: hidden;
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
