<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { SCHEMES, THEME_SCHEMES, THEMES, useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useLayoutPreviewStore, type LayoutPreview } from '@/stores/layout-preview'
import { useLayoutFocusStore } from '@/stores/layout-focus'
import { useSessionStore } from '@/stores/session'
import { useCategoryNavStore } from '@/stores/category-nav'
import { useDrawerStore } from '@/stores/drawer'
import { LAYOUT_SECTIONS, type HomeSection, type LayoutSection } from '@/config/page-layout'
import {
  WIDGETS,
  isI18nText,
  isWidgetGroup,
  layoutOf,
  stateOf,
  widthOf,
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
    label: label(`${widgetKey(widget)}.variants.${value}`, t('shell.variantN', { n: value })),
  }))
// 布局名对应语言文件中的 widgets.<分组>.<部件>.layouts.<布局>，缺少文案时直接显示布局名
const layoutOptions = (widget: string) =>
  (WIDGETS.find((entry) => entry.name === widget)?.layouts ?? []).map((value) => ({
    value,
    label: label(`${widgetKey(widget)}.layouts.${value}`, value),
  }))
const stateOptions = (widget: string) =>
  (WIDGETS.find((entry) => entry.name === widget)?.states ?? []).map((value) => ({
    value,
    label: label(`${widgetKey(widget)}.states.${value}`, value),
  }))
const toRow = (id: string, config: WidgetConfig, title = widgetLabel(config.widget)) => ({
  id,
  title,
  variant: config.variant,
  variants: variantOptions(config.widget),
})

// 固定部件（PAGE_LAYOUT.layout 的槽位）：除样式外，部件有多种布局时列出布局（如抽屉的弹出方向），能调宽度时带上宽度
const widthRange = (widget: string) => WIDGETS.find((entry) => entry.name === widget)?.width
type LayoutSlot = keyof typeof pageLayout.layout
const toSlotRow = (slot: LayoutSlot) => {
  const config = pageLayout.layout[slot]
  return {
    ...toRow(slot, config),
    layout: layoutOf(config),
    layouts: layoutOptions(config.widget),
    width: widthOf(config),
    widthRange: widthRange(config.widget),
  }
}
/** 不在「公共部件」中列出、只在对应场景的页面配置中出现的槽位：抽屉只在打开时配置 */
const SCENE_SLOTS: readonly LayoutSlot[] = ['drawer']
const layoutRows = computed(() =>
  (Object.keys(pageLayout.layout) as LayoutSlot[])
    .filter((slot) => !SCENE_SLOTS.includes(slot))
    .map(toSlotRow),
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
    state: stateOf(item),
    states: stateOptions(item.widget),
  }
}
// 模块组：组名来自配置，样式选项是外框的样式，组内的部件作为子项；
// 组名已说明是哪个区块，组内的模块显示部件名（如「标题栏」）
const toModuleRow = (item: LayoutItem) =>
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
    rows: pageLayout.home[section].map(toModuleRow),
  })),
)

/** 抽屉的内容模块：写法与首页内容模块相同，作为一个分组列出，展开后在右侧一栏配置 */
const drawerGroups = computed(() => [
  {
    id: 'drawerModules',
    title: t('shell.contentModules'),
    rows: pageLayout.drawerModules.map(toModuleRow),
  },
])

/**
 * 左侧面板「公共部件」下面的页面配置，按场景切换：抽屉打开时是抽屉的配置，关上后回到当前页面的配置。
 * 有布局配置的页面各自显示模块分组，其他页面显示提示。
 */
const route = useRoute()
const isDepositPage = computed(() => route.name === 'deposit' || route.name === 'deposit-full')
const isProfilePage = computed(() => route.name === 'profile')
const isAgentActivityPage = computed(() => route.name === 'agent-activity')
const drawer = useDrawerStore()
const pageConfig = computed(() => {
  const none = { inline: [], slots: [], groups: [] }
  // 抽屉本身的布局、宽度直接显示在第一栏；内容模块作为 groups 列出，展开后在右侧配置
  if (drawer.opened) {
    return {
      ...none,
      title: t('shell.drawerSection'),
      // 暂时只配置布局和宽度，不列出样式（也就不渲染样式缩略图）
      inline: [{ ...toSlotRow('drawer'), variants: [] }],
      groups: drawerGroups.value,
      empty: t('shell.drawerEmpty'),
    }
  }
  if (route.name === 'home') {
    return {
      ...none,
      title: t('shell.homeSection'),
      groups: homeGroups.value,
      empty: t('shell.homeEmpty'),
    }
  }
  if (route.name === 'bonuses') {
    return {
      ...none,
      title: t('shell.bonusesSection'),
      groups: [
        {
          id: 'bonusesHeader',
          title: t('shell.homeGroups.header'),
          rows: pageLayout.bonuses.header.map(toModuleRow),
        },
        {
          id: 'bonusesModules',
          title: t('shell.contentModules'),
          rows: pageLayout.bonuses.modules.map(toModuleRow),
        },
      ],
      empty: t('shell.pageEmpty'),
    }
  }
  if (isDepositPage.value) {
    return {
      ...none,
      title: t('shell.depositSection'),
      groups: [
        {
          id: 'depositHeader',
          title: t('shell.topSection'),
          rows: pageLayout.deposit.header.map(toModuleRow),
        },
        {
          id: 'depositModules',
          title: t('shell.contentModules'),
          rows: pageLayout.deposit.modules.map(toModuleRow),
        },
      ],
      empty: t('shell.pageEmpty'),
    }
  }
  if (isProfilePage.value) {
    return {
      ...none,
      title: t('shell.profileSection'),
      groups: [
        {
          id: 'profileHeader',
          title: t('shell.topSection'),
          rows: pageLayout.profile.header.map(toModuleRow),
        },
        {
          id: 'profileModules',
          title: t('shell.contentModules'),
          rows: pageLayout.profile.modules.map(toModuleRow),
        },
      ],
      empty: t('shell.pageEmpty'),
    }
  }
  if (isAgentActivityPage.value) {
    return {
      ...none,
      title: t('shell.agentActivitySection'),
      groups: [
        {
          id: 'agentActivityModules',
          title: t('shell.contentModules'),
          rows: pageLayout.agentActivityModules.map(toModuleRow),
        },
      ],
      empty: t('shell.pageEmpty'),
    }
  }
  return { ...none, title: t('shell.pageSection'), empty: t('shell.pageEmpty') }
})

function onLayoutVariant(slot: string, variant: number) {
  if (slot in pageLayout.layout) {
    pageLayout.setLayoutVariant(slot as keyof typeof pageLayout.layout, variant)
  }
}

const isLayoutSlot = (slot: string): slot is keyof typeof pageLayout.layout =>
  slot in pageLayout.layout

function onLayoutLayout(slot: string, layout: string) {
  if (isLayoutSlot(slot)) pageLayout.setLayoutLayout(slot, layout)
}
function onLayoutWidth(slot: string, width: number) {
  if (isLayoutSlot(slot)) pageLayout.setLayoutWidth(slot, width)
}

/** 面板中的分组 id 就是模块列表名 */
const isLayoutSection = (group: string): group is LayoutSection =>
  (LAYOUT_SECTIONS as readonly string[]).includes(group)

function onHomeVariant(group: string, id: string, variant: number) {
  if (isLayoutSection(group)) pageLayout.setItemVariant(group, id, variant)
}
function onHomeLayout(group: string, id: string, layout: string) {
  if (isLayoutSection(group)) pageLayout.setItemLayout(group, id, layout)
}
function onHomeState(group: string, id: string, state: string) {
  if (isLayoutSection(group)) pageLayout.setItemState(group, id, state)
}
function onHomeMove(group: string, id: string, offset: number) {
  if (isLayoutSection(group)) pageLayout.moveItem(group, id, offset)
}
function onHomeToggle(group: string, id: string, enabled: boolean) {
  if (isLayoutSection(group)) pageLayout.setItemEnabled(group, id, enabled)
}

// 样式选项的缩略图：面板只提供格子，由各页面把部件渲染进去；抽屉内容模块由 views/main 渲染
const layoutPreview = useLayoutPreviewStore()
function onPreviews(
  list: readonly (Omit<LayoutPreview, 'section'> & { group: string | null })[],
) {
  layoutPreview.setPreviews(
    list.flatMap(({ group, ...preview }): LayoutPreview[] => {
      if (group === null) return [{ ...preview, section: 'layout' }]
      return isLayoutSection(group) ? [{ ...preview, section: group }] : []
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
  <div class="layout" :class="{ 'is-full-width-on-mobile': isDepositPage || isProfilePage || isAgentActivityPage }">
    <aside class="side side-left">
      <div class="side-inner">
        <PageLayoutEditor
          :layout="layoutRows"
          :page="pageConfig"
          @layout-variant="onLayoutVariant"
          @layout-layout="onLayoutLayout"
          @layout-width="onLayoutWidth"
          @home-variant="onHomeVariant"
          @home-layout="onHomeLayout"
          @home-state="onHomeState"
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

<style scoped lang="less">
.layout {
  display: flex;
  gap: 24px;
  /* 两侧面板有最大宽度，宽屏上多出的空间留在面板与内容区之间，面板贴住屏幕两侧 */
  justify-content: space-between;
  width: 100%;
  min-height: 100vh;
}

/*
 * 两侧按栏数分配内容区以外的空间（左侧布局面板 3 栏、右侧 2 栏），宽度不随面板内容变化，
 * 两侧每一栏一样宽；栏各自限定最大宽度（240）并贴住屏幕边缘，宽屏上多出的空间留在面板与内容区之间
 */
.side {
  flex: 1 1 0;
  align-self: flex-start;
  position: sticky;
  top: 0;
  min-width: 0;
}

.side-left {
  flex-grow: 3;
}

.side-right {
  flex-grow: 2;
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

@media (max-width: 500px) {
  .layout.is-full-width-on-mobile {
    justify-content: center;

    > .side {
      display: none;
    }
  }
}
</style>
