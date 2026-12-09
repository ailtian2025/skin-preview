<script setup lang="ts">
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { THEMES, useThemeStore } from '@/stores/theme'
import ThemeSwitcher from '@/features/theme/ThemeSwitcher.vue'

const { theme } = storeToRefs(useThemeStore())
</script>

<template>
  <div class="layout">
    <aside class="side side-left"></aside>
    <div class="page" :data-theme="theme">
      <RouterView />
    </div>
    <aside class="side side-right">
      <div class="side-inner">
        <ThemeSwitcher v-model="theme" :themes="THEMES" />
      </div>
    </aside>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  width: 100%;
  min-height: 100vh;
}

.side {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
}

/* 内边距放在内层：.side 在窄屏上宽度为 0，自身不能有 padding，否则会挤占 .page */
.side-inner {
  padding: 24px;
}

/* 主题只作用于内容区 */
.page {
  flex: 0 0 390px;
  width: 390px;
  color: var(--ep-color-text-default);
  background: var(--ep-color-background-fill-body-default);
  transition:
    color 0.5s,
    background-color 0.5s;
}
</style>
