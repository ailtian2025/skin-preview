<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { THEMES, useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { LOCALES } from '@/i18n'
import ThemeSwitcher from '@/features/theme/ThemeSwitcher.vue'
import LocaleSwitcher from '@/features/locale/LocaleSwitcher.vue'

const { t } = useI18n()

const { theme } = storeToRefs(useThemeStore())
const themeOptions = computed(() =>
  THEMES.map((name) => ({ name, label: t(`theme.names.${name}`) })),
)

const localeStore = useLocaleStore()
const { locale } = storeToRefs(localeStore)
</script>

<template>
  <div class="layout">
    <aside class="side side-left"></aside>
    <div class="page" :data-theme="theme">
      <RouterView />
    </div>
    <aside class="side side-right">
      <div class="side-inner">
        <ThemeSwitcher v-model="theme" :themes="themeOptions" />
        <LocaleSwitcher
          :model-value="locale"
          :locales="LOCALES"
          @update:model-value="localeStore.setLocale"
        />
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
  display: flex;
  flex-direction: column;
  gap: 16px;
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
