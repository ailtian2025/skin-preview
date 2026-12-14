<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { resolveWidget, type WidgetConfig } from '@/widgets/registry'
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
  key: 'share',
  label: t('nav.share'),
  icon: IconShare,
  image: shareImage,
  activeImage: shareActiveImage,
}))

const props = defineProps<{
  active: string
  /** 底部导航栏使用的部件和样式，来自页面布局配置 */
  tabBar: WidgetConfig
  /** 左侧面板的缩略图：把 tabBar 指定的样式渲染到 target（CSS 选择器）指向的格子中 */
  tabBarPreviews?: readonly { target: string; tabBar: WidgetConfig }[]
}>()

const TabBar = computed(() => resolveWidget(props.tabBar))

const emit = defineEmits<{
  select: [key: string]
}>()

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
  <div class="tab-layout">
    <main ref="content" class="content">
      <slot />
    </main>
    <!-- 占位：高度与导航栏相同，背景色取自内容区最后一个模块（行内样式都是从页面上读到的实际值，不需要换算） -->
    <div
      class="tab-bar-space"
      :style="{ height: `${barHeight}px`, backgroundColor: spaceColor || undefined }"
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
</style>
