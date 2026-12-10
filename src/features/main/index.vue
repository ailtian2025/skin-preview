<script setup lang="ts">
import { computed } from 'vue'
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

/**
 * 带底部导航栏的页面框架。内容通过默认插槽传入。
 * 对应页面 src/views/main/index.vue；导航项的 key 与 src/router/index.ts 中的路由 name 一一对应。
 */
const { t } = useI18n()

// 文案在这里翻译好再交给 TabBar，widgets 不感知语言
const tabs = computed<TabBarItem[]>(() => [
  { key: 'home', label: t('nav.home'), icon: IconHome, activeIcon: IconHomeFilled },
  { key: 'bonuses', label: t('nav.bonuses'), icon: IconGift, activeIcon: IconGiftFilled },
  { key: 'deposit', label: t('nav.deposit'), icon: IconWallet, activeIcon: IconWalletFilled },
  { key: 'profile', label: t('nav.profile'), icon: IconUser, activeIcon: IconUserFilled },
])

const center = computed<TabBarCenterItem>(() => ({
  key: 'share',
  label: t('nav.share'),
  icon: IconShare,
}))

const props = defineProps<{
  active: string
  /** 底部导航栏使用的部件和样式，来自页面布局配置 */
  tabBar: WidgetConfig
}>()

const TabBar = computed(() => resolveWidget(props.tabBar))

const emit = defineEmits<{
  select: [key: string]
}>()
</script>

<template>
  <div class="tab-layout">
    <main class="content">
      <slot />
    </main>
    <!-- 定位放在外层容器上：样式组件按需异步加载，它的 CSS 晚于这里插入，直接给组件根元素设定位会被覆盖 -->
    <div class="tab-bar">
      <component
        :is="TabBar"
        :items="tabs"
        :center="center"
        :active="active"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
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

/* 吸附在内容区底部，随 .page 列宽度居中，不占满整个屏幕 */
.tab-bar {
  position: sticky;
  bottom: 0;
  z-index: 10;
}
</style>
