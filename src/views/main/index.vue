<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { useDrawerStore } from '@/stores/drawer'
import { useSessionStore } from '@/stores/session'
import MainFeature from '@/features/main/index.vue'
// 抽屉中的游戏、活动入口（VIP、兑换、转盘等）、快捷链接（安全、收藏）、社交账号对应的页面完成后再处理
// open-game / open-activity / open-link / open-social / open-support 事件；目前只有优惠、分享有对应页面
import {
  DEMO_DRAWER_GAMES,
  DEMO_DRAWER_JACKPOT,
  DEMO_DRAWER_SOCIALS,
  DEMO_REGISTER_BONUS,
} from './demo'

const route = useRoute()
const router = useRouter()
const pageLayout = usePageLayoutStore()
const drawer = useDrawerStore()

const active = computed(() => String(route.name ?? ''))

// 切换页面（包括浏览器后退）时收起抽屉
watch(
  () => route.name,
  () => drawer.close(),
)

/** 左侧面板中公共部件（底部导航、抽屉）各样式的缩略图：取对应槽位的部件，换成缩略图的样式 */
const layoutPreview = useLayoutPreviewStore()
function slotPreviews(slot: 'tabBar' | 'drawer') {
  return layoutPreview.previews.flatMap((preview) =>
    preview.section === 'layout' && preview.id === slot
      ? [
          {
            target: preview.target,
            config: { ...pageLayout.layout[slot], variant: preview.variant },
          },
        ]
      : [],
  )
}
const tabBarPreviews = computed(() =>
  slotPreviews('tabBar').map(({ target, config }) => ({ target, tabBar: config })),
)
const drawerPreviews = computed(() =>
  slotPreviews('drawer').map(({ target, config }) => ({ target, drawer: config })),
)

/** 左侧面板中抽屉内容模块各样式的缩略图：模块按缩略图的样式换一份副本 */
const drawerModulePreviews = computed(() =>
  layoutPreview.previews.flatMap((preview) => {
    if (preview.section !== 'drawerModules') return []
    const item = pageLayout.previewItem(preview.section, preview.id, preview.variant)
    return item ? [{ target: preview.target, item }] : []
  }),
)

/** 抽屉内容的运行时数据：余额跟随登录状态，其余待接入接口 */
const session = useSessionStore()
const drawerData = computed(() => ({
  account: session.account && {
    username: session.account.username,
    id: session.account.id,
    avatar: session.account.avatar,
    balance: { amount: session.account.balance, currency: session.account.currency },
  },
  registerBonus: DEMO_REGISTER_BONUS,
  games: DEMO_DRAWER_GAMES,
  jackpot: DEMO_DRAWER_JACKPOT,
  socials: DEMO_DRAWER_SOCIALS,
}))

/** 抽屉活动入口、快捷链接的 key 与页面路由的对应；其他入口的页面完成后再补上 */
const DRAWER_ROUTES: Record<string, string> = {
  promotions: 'bonuses',
  bonus: 'bonuses',
  promotion: 'bonuses',
  invite: 'share',
}

/** 跳转后抽屉随路由变化自动收起 */
function openDrawerEntry(key: string) {
  const name = DRAWER_ROUTES[key]
  if (name) router.push({ name })
}

function onSelect(name: string) {
  if (name !== route.name) router.push({ name })
}

function openDrawerDeposit() {
  drawer.close()
  onSelect('deposit-full')
}
</script>

<template>
  <MainFeature
    :active="active"
    :tab-bar="pageLayout.layout.tabBar"
    :tab-bar-previews="tabBarPreviews"
    :drawer="pageLayout.layout.drawer"
    :drawer-open="drawer.opened"
    :drawer-previews="drawerPreviews"
    :drawer-modules="pageLayout.visibleDrawerModules"
    :drawer-data="drawerData"
    :drawer-module-previews="drawerModulePreviews"
    @select="onSelect"
    @close-drawer="drawer.close"
    @login="session.signInDemo"
    @register="session.signInDemo"
    @deposit="openDrawerDeposit"
    @open-activity="openDrawerEntry"
    @open-link="openDrawerEntry"
  >
    <RouterView />
  </MainFeature>
</template>
