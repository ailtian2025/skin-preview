<script setup lang="ts">
import type { DrawerLinkListEmits, DrawerLinkListProps } from './types'

/**
 * 抽屉快捷链接 · 样式 2（金辉绿 Figma：侧边栏的快捷检索区）。
 * 上方一条分隔线；一行两个直角按钮，左边图标、右边名称，名称过长时截断。图标只取形状，按品牌主色着色。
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
/* 设计稿中下面紧跟在线客服栏（社交账号栏样式 2），相隔 12：这里底部留 2，加上模块间距 10 */
.drawer-link-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 6px;
  margin: 2px 12px 0;
  padding: 20px 0 2px;
  border-top: 1px solid var(--ep-color-border-default);
  list-style: none;
}

.link {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 42px;
  margin: 0;
  padding: 0 10px;
  border: 0;
  background: var(--ep-color-background-fill-surface-raised-l2);
  color: var(--ep-color-text-default);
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
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
