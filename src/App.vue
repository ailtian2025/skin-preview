<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { SCHEMES, THEME_SCHEMES, THEMES, useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useLayoutPreviewStore, type LayoutPreview } from '@/stores/layout-preview'
import { useLayoutFocusStore } from '@/stores/layout-focus'
import { useSessionStore } from '@/stores/session'
import { useCategoryNavStore } from '@/stores/category-nav'
import type { HomeSection } from '@/config/page-layout'
import {
  WIDGETS,
  isI18nText,
  isWidgetGroup,
  layoutOf,
  type LayoutItem,
  type WidgetConfig,
  type WidgetInstance,
} from '@/widgets/registry'
import { LOCALES } from '@/i18n'
import ToggleSwitcher from '@/features/shell/ToggleSwitcher.vue'
import ThemeSwitcher from '@/features/shell/ThemeSwitcher.vue'
import LocaleSwitcher from '@/features/shell/LocaleSwitcher.vue'
import PageLayoutEditor from '@/features/shell/PageLayoutEditor.vue'

const { t, te } = useI18n()

const { theme } = storeToRefs(useThemeStore())
// 主题绑定在 <html> 上：内容区、body 和两侧面板都跟随当前主题，Teleport 到 body 的内容也能取到主题变量
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})
// 主题按明暗分组，每组一个面板；没有主题的组也显示（面板内提示暂无）
const themeGroups = computed(() =>
  SCHEMES.map((scheme) => ({
    scheme,
    title: t(`shell.themeSchemes.${scheme}`),
    themes: THEMES.filter((name) => THEME_SCHEMES[name] === scheme).map((name) => ({
      name,
      label: t(`theme.names.${name}`),
    })),
  })),
)

const pageLayout = usePageLayoutStore()

// 部件和样式按目录自动收集；文案缺失时直接显示部件名 / 「样式 N」，新增样式后忘记补文案也不会显示成 key
const label = (key: string, fallback: string) => (te(key) ? t(key) : fallback)
// 部件名 "<分组>/<部件>" 对应语言文件中的 widgets.<分组>.<部件>
const widgetKey = (widget: string) => `widgets.${widget.replace('/', '.')}`
const widgetLabel = (widget: string) => label(`${widgetKey(widget)}.name`, widget)
// 样式不单独起名，统一叫「样式 N」：面板中看缩略图区分，名称只给读屏用
const variantOptions = (widget: string) =>
  (WIDGETS.find((entry) => entry.name === widget)?.variants ?? []).map((value) => ({
    value,
    label: t('shell.variantN', { n: value }),
  }))
// 布局名对应语言文件中的 widgets.<分组>.<部件>.layouts.<布局>，缺少文案时直接显示布局名
const layoutOptions = (widget: string) =>
  (WIDGETS.find((entry) => entry.name === widget)?.layouts ?? []).map((value) => ({
    value,
    label: label(`${widgetKey(widget)}.layouts.${value}`, value),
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
/** 模块的名称：默认用 props 里的标题（如占位模块的「PG 游戏」）区分同一部件的多个实例；useWidgetName 时直接用部件名 */
const toWidgetRow = (item: WidgetInstance, useWidgetName = false) => {
  const title = item.props?.title
  const row =
    !useWidgetName && isI18nText(title) ? toRow(item.id, item, t(title.i18n)) : toRow(item.id, item)
  return {
    ...row,
    enabled: item.enabled !== false,
    layout: layoutOf(item),
    layouts: layoutOptions(item.widget),
  }
}
// 模块组：组名来自配置，样式选项是外框的样式，组内的部件作为子项；
// 组名已说明是哪个区块，组内的模块显示部件名（如「标题栏」）
const toHomeRow = (item: LayoutItem) =>
  isWidgetGroup(item)
    ? {
        id: item.id,
        title: t(item.title.i18n),
        enabled: item.enabled !== false,
        ...(item.frame && {
          variant: item.frame.variant,
          variants: variantOptions(item.frame.widget),
        }),
        children: item.children.map((child) => toWidgetRow(child, true)),
      }
    : toWidgetRow(item)
const HOME_SECTIONS: readonly HomeSection[] = ['header', 'modules']
const homeGroups = computed(() =>
  HOME_SECTIONS.map((section) => ({
    id: section,
    title: t(`shell.homeGroups.${section}`),
    rows: pageLayout.home[section].map(toHomeRow),
  })),
)

function onLayoutVariant(slot: string, variant: number) {
  if (slot in pageLayout.layout) {
    pageLayout.setLayoutVariant(slot as keyof typeof pageLayout.layout, variant)
  }
}

const isHomeSection = (group: string): group is HomeSection =>
  (HOME_SECTIONS as readonly string[]).includes(group)

function onHomeVariant(group: string, id: string, variant: number) {
  if (isHomeSection(group)) pageLayout.setHomeVariant(group, id, variant)
}
function onHomeLayout(group: string, id: string, layout: string) {
  if (isHomeSection(group)) pageLayout.setHomeLayout(group, id, layout)
}
function onHomeMove(group: string, id: string, offset: number) {
  if (isHomeSection(group)) pageLayout.moveHomeItem(group, id, offset)
}
function onHomeToggle(group: string, id: string, enabled: boolean) {
  if (isHomeSection(group)) pageLayout.setHomeEnabled(group, id, enabled)
}

// 样式选项的缩略图：面板只提供格子，由页面（views/main、views/main/tabs/home）把部件渲染进去
const layoutPreview = useLayoutPreviewStore()
function onPreviews(
  list: readonly { target: string; group: string | null; id: string; variant: number }[],
) {
  layoutPreview.setPreviews(
    list.flatMap(({ group, ...preview }): LayoutPreview[] => {
      if (group === null) return [{ ...preview, section: 'layout' }]
      return isHomeSection(group) ? [{ ...preview, section: group }] : []
    }),
  )
}

// 面板中选中（展开）内容模块时，首页滚动到该模块；顶部区总在页面顶部，不需要定位
const layoutFocus = useLayoutFocusStore()
function onHomeSelect(group: string, id: string) {
  if (group === 'modules') layoutFocus.focusModule(id)
}

const localeStore = useLocaleStore()
const { locale } = storeToRefs(localeStore)

// 登录开关：预览部件在已登录 / 未登录下的视图，用演示账户模拟登录
const session = useSessionStore()
const loggedIn = computed({
  get: () => session.loggedIn,
  set: (value: boolean) => (value ? session.signInDemo() : session.signOut()),
})

// 分类导航开关：预览分类导航在游戏分类 / 厂商分类下的视图
const categoryNav = useCategoryNavStore()
const providerCategories = computed({
  get: () => categoryNav.kind === 'provider',
  set: (value: boolean) => categoryNav.setKind(value ? 'provider' : 'game'),
})
</script>

<template>
  <div class="layout">
    <aside class="side side-left">
      <div class="side-inner">
        <PageLayoutEditor
          :layout="layoutRows"
          :home="homeGroups"
          @layout-variant="onLayoutVariant"
          @home-variant="onHomeVariant"
          @home-layout="onHomeLayout"
          @move="onHomeMove"
          @toggle="onHomeToggle"
          @previews="onPreviews"
          @select="onHomeSelect"
        />
      </div>
    </aside>
    <div class="page">
      <RouterView />
    </div>
    <aside class="side side-right">
      <div class="side-inner side-columns">
        <div class="side-column">
          <ToggleSwitcher
            v-model="loggedIn"
            :title="t('shell.session')"
            :on-label="t('shell.loggedIn')"
            :off-label="t('shell.loggedOut')"
          />
          <ToggleSwitcher
            v-model="providerCategories"
            :title="t('shell.categoryNav')"
            :on-label="t('shell.providerCategories')"
            :off-label="t('shell.gameCategories')"
          />
          <LocaleSwitcher
            :model-value="locale"
            :locales="LOCALES"
            @update:model-value="localeStore.setLocale"
          />
        </div>
        <div class="side-column">
          <ThemeSwitcher
            v-for="group in themeGroups"
            :key="group.scheme"
            v-model="theme"
            :title="group.title"
            :themes="group.themes"
          />
        </div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  gap: 24px;
  /* 两侧面板有最大宽度，宽屏上多出的空间留在面板与内容区之间，面板贴住屏幕两侧 */
  justify-content: space-between;
  width: 100%;
  min-height: 100vh;
}

.side {
  align-self: flex-start;
  position: sticky;
  top: 0;
  min-width: 0;
}

/* 左侧面板与屏幕同高：布局面板分三栏（列表 / 展开的选项 / 组内模块的选项），各自在栏内滚动 */
.side-left .side-inner {
  height: 100vh;
  overflow: hidden;
}

/* 内边距放在内层：.side 在窄屏上宽度为 0，自身不能有 padding，否则会挤占 .page */
.side-inner {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 右侧面板分左右两栏：左栏放开关和语言，右栏放主题；两栏各自从上往下排列，高度互不影响 */
.side-columns {
  display: grid;
  /* 每栏最宽 240，同样不随屏幕缩放 */
  /* prettier-ignore */
  grid-template-columns: repeat(2, minmax(0, 240PX));
  /* 两栏贴住屏幕右侧，宽屏上多出的空间留在左边 */
  justify-content: end;
  align-items: start;
}

.side-column {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

/* 内容区：底色用 body-default，与外壳的 surface-lowered 区分 */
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
