<script setup lang="ts">
import type { DrawerGameCardEmits, DrawerGameCardProps } from './types'

/**
 * 抽屉游戏卡片 · 样式 2（金辉绿 Figma：侧边栏「6 game」，366 × 150）。
 * 直角描边卡片，左上角是图标和标题（不显示说明），下方一行直角的竖版游戏封面，放不下的裁掉。
 */
defineProps<DrawerGameCardProps>()
const emit = defineEmits<DrawerGameCardEmits>()
</script>

<template>
  <section class="drawer-game-card">
    <h2 class="title">
      <img v-if="icon" class="icon" :src="icon" alt="" />
      <span class="title-text">{{ title }}</span>
    </h2>
    <ul class="games">
      <li v-for="game in games" :key="game.id" class="game">
        <button
          type="button"
          class="game-button"
          :aria-label="game.name"
          @click="emit('open-game', game.id)"
        >
          <img class="game-image" :src="game.image" alt="" />
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放；绝对定位的坐标按描边内侧计算（设计稿坐标减 1） */
.drawer-game-card {
  position: relative;
  height: 150px;
  margin: 0 12px;
  overflow: hidden;
  border: 1px solid var(--ep-color-border-default);
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.title {
  position: absolute;
  top: 7px;
  right: 12px;
  left: 6px;
  display: flex;
  align-items: center;
  gap: 3px;
  margin: 0;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
}

.icon {
  flex: none;
  width: 30px;
  height: 30px;
}

.title-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.games {
  position: absolute;
  top: 57px;
  right: 13px;
  left: 13px;
  display: flex;
  gap: 16px;
  height: 74px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
}

.game {
  flex: none;
  width: 54.815px;
  height: 74px;
}

.game-button {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: -2px;
  }
}

.game-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
