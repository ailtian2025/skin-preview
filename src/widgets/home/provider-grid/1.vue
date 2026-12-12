<script setup lang="ts">
import type { ProviderGridEmits, ProviderGridProps } from './types'

/**
 * 厂商列表 · 样式 1（Figma：首页「底部厂商」，366 宽）。
 * 每行 3 个厂商，logo 在左、名称在右；只负责显示，点击通过 select 事件抛出。
 */
defineProps<ProviderGridProps>()
const emit = defineEmits<ProviderGridEmits>()
</script>

<template>
  <ul class="provider-grid">
    <li v-for="item in items" :key="item.key">
      <button type="button" class="item" @click="emit('select', item.key)">
        <img class="logo" :src="item.logo" alt="" />
        <span class="name">{{ item.name }}</span>
      </button>
    </li>
  </ul>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.provider-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 8px;
  margin: 10px 12px 0;
  padding: 0;
  list-style: none;
  opacity: 0.8;
}

.item {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 40px;
  /* 设计稿的描边在内侧不占位置，内容距外沿 10：扣掉 1px 边框 */
  padding: 0 9px;
  border: 1px solid var(--ep-color-border-selected);
  border-radius: var(--ep-border-radius-m);
  background: linear-gradient(
    90deg,
    var(--ep-color-background-fill-surface-lowered),
    var(--ep-color-background-fill-surface-raised-l1)
  );
  cursor: pointer;
}

.logo {
  flex: none;
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.name {
  min-width: 0;
  overflow: hidden;
  color: var(--ep-color-text-weak);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: 1px;
}
</style>
