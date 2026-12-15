<script setup lang="ts">
import type { DrawerGameCardEmits, DrawerGameCardProps } from './types'

/**
 * 抽屉游戏卡片 · 样式 1（Figma：侧边栏「6 game」，310 × 150）。
 * 左上角是图标、标题和说明，下方一行竖版游戏封面；卡片左上角有一团主色光晕（切图只取形状，按主题的主色着色）。
 */
defineProps<DrawerGameCardProps>()
const emit = defineEmits<DrawerGameCardEmits>()
</script>

<template>
  <section class="drawer-game-card">
    <span class="glow" aria-hidden="true" />
    <header class="header">
      <h2 class="title">
        <img v-if="icon" class="icon" :src="icon" alt="" />
        <span class="title-text">{{ title }}</span>
      </h2>
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </header>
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
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-game-card {
  position: relative;
  height: 150px;
  margin: 0 15px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-surface-default);
  background: var(--ep-color-background-fill-surface-raised-l2);
  box-shadow: 0 2px 4px var(--ep-color-background-fill-glow-primary-opacity-40);
}

/* 光晕：设计稿中是旋转 -39.33° 的模糊椭圆，中心在卡片 (43.42, 15.62) */
.glow {
  position: absolute;
  top: -160.39px;
  left: -96.57px;
  width: 279.98px;
  height: 352.013px;
  background: var(--ep-color-background-fill-glow-primary-opacity-100);
  transform: rotate(-39.33deg);
  mask-image: url('./assets/glow.svg');
  mask-size: 100% 100%;
  pointer-events: none;
}

.header {
  position: absolute;
  top: 9px;
  right: 10px;
  left: 10px;
}

.title {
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

.title-text,
.subtitle {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.subtitle {
  margin: 0;
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
}

/* 封面一行居中排列，卡片变窄时两端放不下的裁掉 */
.games {
  position: absolute;
  top: 67px;
  right: 5px;
  left: 5px;
  display: flex;
  justify-content: center;
  gap: 6px;
  height: 68px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border-radius: var(--ep-border-radius-m);
  list-style: none;
}

.game {
  flex: none;
  width: 50.37px;
  height: 68px;
}

.game-button {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--ep-border-radius-surface-default);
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
