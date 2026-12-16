<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  layoutOf,
  resolveWidget,
  widthOf,
  type LayoutItem,
  type WidgetConfig,
} from '@/widgets/registry'
import type { TabBarCenterItem, TabBarItem } from '@/widgets/common/tab-bar/types'
import IconHome from '@/components/icons/IconHome.vue'
import IconHomeFilled from '@/components/icons/IconHomeFilled.vue'
import IconGift from '@/components/icons/IconGift.vue'
import IconGiftFilled from '@/components/icons/IconGiftFilled.vue'
import IconShare from '@/components/icons/IconShare.vue'
import IconWallet from '@/components/icons/IconWallet.vue'
import IconWalletFilled from '@/components/icons/IconWalletFilled.vue'
import IconUser from '@/components/icons/IconUser.vue'
import IconUserFilled from '@/components/icons/IconUserFilled.vue'
import homeImage from '@/assets/tab-bar/home.webp'
import homeActiveImage from '@/assets/tab-bar/home-active.webp'
import bonusesImage from '@/assets/tab-bar/bonuses.webp'
import bonusesActiveImage from '@/assets/tab-bar/bonuses-active.webp'
import shareImage from '@/assets/tab-bar/share.webp'
import shareActiveImage from '@/assets/tab-bar/share-active.webp'
import depositImage from '@/assets/tab-bar/deposit.webp'
import depositActiveImage from '@/assets/tab-bar/deposit-active.webp'
import profileImage from '@/assets/tab-bar/profile.webp'
import profileActiveImage from '@/assets/tab-bar/profile-active.webp'
import brandMark from '@/assets/brand/logo-mark.webp'
import DrawerContent, { type DrawerData } from './DrawerContent.vue'

/**
 * 带底部导航栏的页面框架。内容通过默认插槽传入。
 * 对应页面 src/views/main/index.vue；导航项的 key 与 src/router/index.ts 中的路由 name 一一对应。
 */
const { t } = useI18n()

// 文案在这里翻译好再交给 TabBar，widgets 不感知语言。
// icon / activeIcon 是线框图标（样式 1 凸起式使用），image / activeImage 是插画图标（样式 2 插画式使用）
const tabs = computed<TabBarItem[]>(() => [
  {
    key: 'home',
    label: t('nav.home'),
    icon: IconHome,
    activeIcon: IconHomeFilled,
    image: homeImage,
    activeImage: homeActiveImage,
  },
  {
    key: 'bonuses',
    label: t('nav.bonuses'),
    icon: IconGift,
    activeIcon: IconGiftFilled,
    image: bonusesImage,
    activeImage: bonusesActiveImage,
  },
  {
    key: 'deposit',
    label: t('nav.deposit'),
    icon: IconWallet,
    activeIcon: IconWalletFilled,
    image: depositImage,
    activeImage: depositActiveImage,
  },
  {
    key: 'profile',
    label: t('nav.profile'),
    icon: IconUser,
    activeIcon: IconUserFilled,
    image: profileImage,
    activeImage: profileActiveImage,
  },
])

const center = computed<TabBarCenterItem>(() => ({
  key: 'agent-activity',
  label: t('nav.agentActivity'),
  icon: IconShare,
  image: shareImage,
  activeImage: shareActiveImage,
}))

/** 公共部件的配置：部件有多种布局、能调宽度时带 layout / width */
type DrawerConfig = WidgetConfig & { layout?: string; width?: number }

const props = defineProps<{
  active: string
  /** 底部导航栏使用的部件和样式，来自页面布局配置 */
  tabBar: WidgetConfig
  /** 左侧面板的缩略图：把 tabBar 指定的样式渲染到 target（CSS 选择器）指向的格子中 */
  tabBarPreviews?: readonly { target: string; tabBar: WidgetConfig }[]
  /** 抽屉（侧边菜单）使用的部件、样式、布局（弹出方向）和宽度（百分比），来自页面布局配置 */
  drawer: DrawerConfig
  /** 抽屉是否打开 */
  drawerOpen: boolean
  /** 左侧面板中抽屉各样式的缩略图，渲染成打开的样子 */
  drawerPreviews?: readonly { target: string; drawer: DrawerConfig }[]
  /** 抽屉的内容模块（只含要显示的），来自页面布局配置 */
  drawerModules: readonly LayoutItem[]
  /** 抽屉内容的运行时数据（余额、游戏、奖池、社交账号等） */
  drawerData: DrawerData
  /** 左侧面板中抽屉内容模块各样式的缩略图：把 item 渲染到 target 指向的格子中 */
  drawerModulePreviews?: readonly { target: string; item: LayoutItem }[]
}>()

const TabBar = computed(() => resolveWidget(props.tabBar))
const Drawer = computed(() => resolveWidget(props.drawer))

/** 抽屉的标题、关闭按钮文案、品牌，以及配置里的布局和宽度（没写时用部件的默认值），页面和缩略图共用 */
const drawerBindings = (config: DrawerConfig) => ({
  title: t('drawer.title'),
  closeLabel: t('drawer.close'),
  brandMark,
  brandName: t('brand.name'),
  brandTagline: t('brand.tagline'),
  layout: layoutOf(config),
  width: widthOf(config),
})

const emit = defineEmits<{
  select: [key: string]
  /** 点抽屉的遮罩、关闭按钮或按 Esc */
  'close-drawer': []
  // 以下为抽屉内容模块的事件，见 DrawerContent
  login: []
  register: []
  deposit: []
  'open-game': [id: string]
  'open-activity': [key: string]
  'open-link': [key: string]
  'open-social': [key: string]
  'open-support': []
}>()

/** 抽屉内容模块的事件原样转给页面 */
const drawerListeners = {
  onLogin: () => emit('login'),
  onRegister: () => emit('register'),
  onDeposit: () => emit('deposit'),
  onOpenGame: (id: string) => emit('open-game', id),
  onOpenActivity: (key: string) => emit('open-activity', key),
  onOpenLink: (key: string) => emit('open-link', key),
  onOpenSocial: (key: string) => emit('open-social', key),
  onOpenSupport: () => emit('open-support'),
}

// 导航栏 fixed 后脱离文档流，内容底部留出与它等高的占位，避免最后的内容被遮住。
// 不同样式的高度不同、样式组件又是异步加载的，所以按实际高度测量。
const barRef = useTemplateRef<HTMLElement>('bar')
const contentRef = useTemplateRef<HTMLElement>('content')
const barHeight = ref(0)

// 占位的背景色与内容区最后一个模块相同：导航栏有透明的部分（如样式 1 凸起两侧），
// 滚到底部时从那里透出的是占位，颜色一致才像同一块底色延伸到了屏幕底部。
// 最后一个模块随页面、面板配置变化，所以从页面上读取实际颜色，而不是写死某个变量。
const spaceColor = ref('')

function isTransparent(color: string): boolean {
  return color === '' || color === 'transparent' || /[,/]\s*0\)$/.test(color)
}

/** 从内容区最后一个子元素逐层往下找，取贴住底边、占满宽度的最深一层不透明背景色；都没有时返回空字符串 */
function bottomBackground(root: HTMLElement): string {
  const rootRect = root.getBoundingClientRect()
  let color = ''
  let el = root.lastElementChild
  while (el instanceof HTMLElement) {
    const style = getComputedStyle(el)
    if (style.display !== 'contents') {
      const rect = el.getBoundingClientRect()
      if (rect.bottom < rootRect.bottom - 1 || rect.width < rootRect.width - 1) break
      if (!isTransparent(style.backgroundColor)) color = style.backgroundColor
    }
    el = el.lastElementChild
  }
  return color
}

let frame = 0
function updateSpaceColor() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    if (contentRef.value) spaceColor.value = bottomBackground(contentRef.value)
  })
}

let resizeObserver: ResizeObserver | undefined
let mutationObserver: MutationObserver | undefined

onMounted(() => {
  resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === barRef.value) {
        barHeight.value = entry.borderBoxSize[0]?.blockSize ?? entry.target.clientHeight
      }
    }
    updateSpaceColor()
  })
  if (barRef.value) resizeObserver.observe(barRef.value)

  const content = contentRef.value
  if (!content) return
  resizeObserver.observe(content)
  // 模块增删、换样式（异步加载完成）、切换子页时元素会变化；切换主题时颜色会变化
  mutationObserver = new MutationObserver(updateSpaceColor)
  mutationObserver.observe(content, { childList: true, subtree: true, attributeFilter: ['class'] })
  const themed = content.closest('[data-theme]')
  if (themed) mutationObserver.observe(themed, { attributeFilter: ['data-theme'] })
  // 背景色带过渡动画时，等过渡结束再取一次
  content.addEventListener('transitionend', updateSpaceColor)
  updateSpaceColor()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
  contentRef.value?.removeEventListener('transitionend', updateSpaceColor)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="tab-layout" :style="{ '--tab-bar-height': `${barHeight}px` }">
    <main ref="content" class="content">
      <slot />
    </main>
    <!-- 占位：高度与导航栏相同，背景色取自内容区最后一个模块（行内样式都是从页面上读到的实际值，不需要换算） -->
    <div
      class="tab-bar-space"
      :style="{ backgroundColor: spaceColor || undefined }"
      aria-hidden="true"
    />
    <!-- 定位放在外层容器上：样式组件按需异步加载，它的 CSS 晚于这里插入，直接给组件根元素设定位会被覆盖 -->
    <div ref="bar" class="tab-bar-dock">
      <component
        :is="TabBar"
        :items="tabs"
        :center="center"
        :active="active"
        @select="emit('select', $event)"
      />
    </div>
    <!-- 抽屉：容器固定在 .page 这一列上、与屏幕同高，抽屉铺满容器；内容是配置里的抽屉内容模块 -->
    <div class="drawer-dock">
      <component
        :is="Drawer"
        :open="drawerOpen"
        v-bind="drawerBindings(drawer)"
        @close="emit('close-drawer')"
      >
        <DrawerContent
          v-if="drawerModules.length"
          :modules="drawerModules"
          :data="drawerData"
          v-bind="drawerListeners"
        />
        <p v-else class="drawer-placeholder">{{ t('drawer.placeholder') }}</p>
      </component>
    </div>
    <!-- 左侧面板的缩略图：格子由面板提供，defer 等面板的格子渲染完成后再挂载 -->
    <Teleport v-for="preview in tabBarPreviews" :key="preview.target" :to="preview.target" defer>
      <div class="tab-bar-preview">
        <component
          :is="resolveWidget(preview.tabBar)"
          :items="tabs"
          :center="center"
          :active="active"
        />
      </div>
    </Teleport>
    <Teleport v-for="preview in drawerPreviews" :key="preview.target" :to="preview.target" defer>
      <div class="drawer-preview">
        <component :is="resolveWidget(preview.drawer)" open v-bind="drawerBindings(preview.drawer)">
          <DrawerContent v-if="drawerModules.length" :modules="drawerModules" :data="drawerData" />
          <p v-else class="drawer-placeholder">{{ t('drawer.placeholder') }}</p>
        </component>
      </div>
    </Teleport>
    <Teleport
      v-for="preview in drawerModulePreviews"
      :key="preview.target"
      :to="preview.target"
      defer
    >
      <div class="drawer-module-preview">
        <DrawerContent :modules="[preview.item]" :data="drawerData" />
      </div>
    </Teleport>
  </div>
</template>

<style scoped lang="less">
.tab-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.content {
  flex: 1 1 auto;
  min-height: 0;
}

.tab-bar-space {
  flex: none;
  height: var(--tab-bar-height);
}

/*
 * 固定在屏幕底部。不设 left / right：水平方向停在它在文档流中的位置，即 .page 这一列的左边，
 * 宽度与 .page 相同（390，随屏幕缩放），不占满整个屏幕。
 * 类名不要用 .tab-bar：scoped 样式也会作用到子组件的根元素上，而导航栏各样式的根元素就叫 .tab-bar。
 */
.tab-bar-dock {
  position: fixed;
  bottom: 0;
  z-index: 10;
  width: 390px;
}

/* 缩略图垫上内容区的底色：导航栏透明的部分（如样式 1 凸起两侧）和页面上一样透出内容区 */
.tab-bar-preview {
  background: var(--ep-color-background-fill-body-default);
}

/*
 * 抽屉的容器：与 .tab-bar-dock 一样不设 left / right，水平方向停在 .page 这一列上，宽度与 .page 相同；
 * 纵向与屏幕同高。容器本身不接收点击，关闭的抽屉不会挡住页面（打开时由抽屉自己接收点击）。
 * 盖在底部导航栏（z-index 10）上面
 */
.drawer-dock {
  position: fixed;
  top: 0;
  z-index: 20;
  width: 390px;
  height: 100vh;
  height: 100dvh;
  pointer-events: none;
}

/* 缩略图：给抽屉一个与页面上比例相近的定位容器（按 390 宽排版，格子最高 150，超出部分裁掉） */
.drawer-preview {
  position: relative;
  height: 480px;
  background: var(--ep-color-background-fill-body-default);
}

/* 抽屉内容模块的缩略图：垫上抽屉的底色和文字色，和抽屉里看到的一样（按 390 宽排版） */
.drawer-module-preview {
  display: flex;
  flex-direction: column;
  padding: 10px 0;
  isolation: isolate;
  color: var(--ep-color-text-default);
  background: var(--ep-color-background-fill-body-default);
}

.drawer-placeholder {
  margin: 0;
  padding: 24px 16px;
  font-size: var(--ep-font-size-m);
  text-align: center;
  color: var(--ep-color-text-weaker);
}
</style>
