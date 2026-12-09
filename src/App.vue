<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { THEMES, useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { usePageLayoutStore } from '@/stores/page-layout'
import { WIDGETS, isI18nText, type WidgetConfig } from '@/widgets/registry'
import { LOCALES } from '@/i18n'
import ThemeSwitcher from '@/features/shell/ThemeSwitcher.vue'
import LocaleSwitcher from '@/features/shell/LocaleSwitcher.vue'
import PageLayoutEditor from '@/features/shell/PageLayoutEditor.vue'

const { t, te } = useI18n()

const { theme } = storeToRefs(useThemeStore())
const themeOptions = computed(() =>
  THEMES.map((name) => ({ name, label: t(`theme.names.${name}`) })),
)

const pageLayout = usePageLayoutStore()

// 部件和样式按目录自动收集；文案缺失时直接显示部件名 / 「样式 N」，新增样式后忘记补文案也不会显示成 key
const label = (key: string, fallback: string) => (te(key) ? t(key) : fallback)
const widgetLabel = (widget: string) => label(`widgets.${widget}.name`, widget)
const variantOptions = (widget: string) =>
  (WIDGETS.find((entry) => entry.name === widget)?.variants ?? []).map((value) => ({
    value,
    label: label(`widgets.${widget}.variants.${value}`, t('shell.variantN', { n: value })),
  }))
const toRow = (id: string, config: WidgetConfig, title = widgetLabel(config.widget)) => ({
  id,
  title,
  variant: config.variant,
  variants: variantOptions(config.widget),
})

const layoutRows = computed(() =>
  Object.entries(pageLayout.layout).map(([slot, config]) => toRow(slot, config)),
)
const homeRows = computed(() =>
  pageLayout.home.map((item) => {
    const title = item.props?.title
    const row = isI18nText(title) ? toRow(item.id, item, t(title.i18n)) : toRow(item.id, item)
    return { ...row, enabled: item.enabled !== false }
  }),
)

function onLayoutVariant(slot: string, variant: number) {
  if (slot in pageLayout.layout) {
    pageLayout.setLayoutVariant(slot as keyof typeof pageLayout.layout, variant)
  }
}

const localeStore = useLocaleStore()
const { locale } = storeToRefs(localeStore)
</script>

<template>
  <div class="layout">
    <aside class="side side-left">
      <div class="side-inner">
        <PageLayoutEditor
          :layout="layoutRows"
          :home="homeRows"
          @layout-variant="onLayoutVariant"
          @home-variant="pageLayout.setHomeVariant"
          @move="pageLayout.moveHomeItem"
          @toggle="pageLayout.setHomeEnabled"
        />
      </div>
    </aside>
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
  /* 两侧面板有最大宽度，宽屏上多出的空间留在面板与内容区之间，面板贴住屏幕两侧 */
  justify-content: space-between;
  width: 100%;
  min-height: 100vh;
}

.side {
  flex: 1 1 0;
  align-self: flex-start;
  position: sticky;
  top: 0;
  min-width: 0;
  /* 控制面板不随屏幕缩放，保持固定的最大宽度 */
  /* prettier-ignore */
  max-width: 440PX;
  max-height: 100vh;
  overflow: hidden auto;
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
