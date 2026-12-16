<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { useLayoutFocusStore } from '@/stores/layout-focus'
import { useDrawerStore } from '@/stores/drawer'
import { useSessionStore } from '@/stores/session'
import { useCategoryNavStore, type CategoryKind } from '@/stores/category-nav'
import { useLocaleStore } from '@/stores/locale'
import { LOCALES } from '@/i18n'
import HomeFeature from '@/features/main/tabs/home/index.vue'
// 中奖播报、未读公告数、奖池金额、中奖排行、视频待接入接口；公告弹窗、搜索页、厂商页、游戏页完成后再处理 open-notices / search / open-category /
// view-all-games / open-game / open-showcase / open-provider 事件；游戏列表的「加载更多」暂不处理，只显示第一页；
// 视频有地址时由部件原位播放，play-video 留给以后统计播放或打开视频页；页脚社交账号接入跳转地址后再处理 open-social
import {
  DEMO_APP_VERSION,
  DEMO_BANNERS,
  DEMO_CATEGORIES,
  DEMO_CERTIFICATIONS,
  DEMO_GAME_COVERS,
  DEMO_GAME_LISTS,
  DEMO_JACKPOT,
  DEMO_PARTNERS,
  DEMO_PAYMENT_METHODS,
  DEMO_PROMOS,
  DEMO_PROVIDER_LOGOS,
  DEMO_PROVIDERS,
  DEMO_RANKING,
  DEMO_SHOWCASE,
  DEMO_SOCIALS,
  DEMO_UNREAD_NOTICES,
  DEMO_VIDEOS,
  DEMO_WINNERS,
} from './demo'

const { t } = useI18n()
const router = useRouter()
const pageLayout = usePageLayoutStore()
const session = useSessionStore()
const categoryNav = useCategoryNavStore()
const localeStore = useLocaleStore()
/** 顶部导航栏的菜单按钮打开页面框架的抽屉 */
const drawer = useDrawerStore()

/** 注册奖励：待接入活动接口，先用设计稿上的金额 */
const registerBonus = { amount: 999, currency: 'BRL' }

/**
 * 首页内容模块中某个部件当前选中的样式编号（含模块组内的部件）；未使用该部件时为 undefined。
 * 传 source 时只找该数据来源的实例（如热门游戏的游戏列表）
 */
function variantOf(widget: string, source?: string): number | undefined {
  for (const item of pageLayout.home.modules) {
    const items = 'children' in item ? item.children : [item]
    const found = items.find(
      (child) => child.widget === widget && (source === undefined || child.source === source),
    )
    if (found) return found.variant
  }
  return undefined
}

/**
 * 主轮播、营销图：待接入运营配置接口（接口会连同样式一起返回）。
 * 演示阶段按样式取对应的一组图，左侧面板切换样式时图片跟着换。
 */
const bannersOf = (variant = 1) => DEMO_BANNERS[variant] ?? []
const promosOf = (variant = 1) => DEMO_PROMOS[variant] ?? []
/** 视频区：演示阶段按样式取对应的封面 */
const videoOf = (variant = 1) => DEMO_VIDEOS[variant] ?? DEMO_VIDEOS[1]!
/** 支付方式：演示阶段按样式取对应的一组 logo */
const paymentMethodsOf = (variant = 1) => DEMO_PAYMENT_METHODS[variant] ?? DEMO_PAYMENT_METHODS[1]!

const banners = computed(() => bannersOf(variantOf('home/banner-carousel')))
const promos = computed(() => promosOf(variantOf('home/promo-grid')))
const video = computed(() => videoOf(variantOf('home/video')))
const paymentMethods = computed(() => paymentMethodsOf(variantOf('home/payment-methods')))

/** 缩略图中随样式变化的演示数据：按缩略图的样式取，其余数据与页面相同 */
function previewData({
  widget,
  variant,
  source,
}: {
  widget: string
  variant: number
  source?: string
}) {
  switch (widget) {
    case 'home/banner-carousel':
      return { banners: bannersOf(variant) }
    case 'home/promo-grid':
      return { promos: promosOf(variant) }
    case 'home/video':
      return { video: videoOf(variant) }
    case 'home/payment-methods':
      return { paymentMethods: paymentMethodsOf(variant) }
    case 'home/game-grid':
      return source
        ? { gameLists: { ...gameLists.value, [source]: gameListOf(source, variant) } }
        : undefined
    default:
      return undefined
  }
}

/** 左侧面板中首页模块各样式的缩略图：模块按缩略图的样式换一份副本，模块组换的是外框样式 */
const layoutPreview = useLayoutPreviewStore()
const previews = computed(() =>
  layoutPreview.previews.flatMap((preview) => {
    if (preview.section !== 'header' && preview.section !== 'modules') return []
    const item = pageLayout.previewItem(preview.section, preview.id, preview.variant)
    if (!item) return []
    const data = 'widget' in item ? previewData(item) : undefined
    return [{ target: preview.target, item, data }]
  }),
)

/** 左侧面板选中的内容模块：首页滚动到该模块 */
const layoutFocus = useLayoutFocusStore()

/** 分类名称按当前语言翻译（厂商名原样显示） */
function categoryList(kind: CategoryKind) {
  return DEMO_CATEGORIES[kind].map(({ label, ...item }) => ({
    ...item,
    label: typeof label === 'string' ? label : t(label.i18n),
  }))
}

/** 分类导航：待接入游戏分类接口；显示游戏分类还是厂商分类由右侧面板的开关决定 */
const categories = computed(() => categoryList(categoryNav.kind))

/** 分类卡片：显示与分类导航相反的一种分类，导航是游戏分类时卡片是厂商分类，反之亦然 */
const cardCategories = computed(() =>
  categoryList(categoryNav.kind === 'game' ? 'provider' : 'game'),
)

// ===== 热门游戏 =====

/** 热门区的自定义卡片：名称按当前语言翻译 */
const showcase = computed(() => ({
  primary: { ...DEMO_SHOWCASE.primary, label: t(DEMO_SHOWCASE.primary.label) },
  items: DEMO_SHOWCASE.items.map((item) => ({ ...item, label: t(item.label) })),
}))

/**
 * 一个游戏分类的列表（热门、PG、TaDa）：只显示第一页；演示时按游戏列表的样式取一组封面循环使用，id 加上序号保证唯一
 */
function gameListOf(source: string, variant = 1) {
  const { total = 0, pageSize = 0 } = DEMO_GAME_LISTS[source] ?? {}
  const covers = DEMO_GAME_COVERS[variant] ?? DEMO_GAME_COVERS[1]!
  return {
    total,
    games: Array.from({ length: pageSize }, (_, index) => {
      const cover = covers[index % covers.length]!
      return { ...cover, id: `${cover.id}-${index}` }
    }),
  }
}

/** 各游戏分类的列表：封面随各自游戏列表的样式变化 */
const gameLists = computed(() =>
  Object.fromEntries(
    Object.keys(DEMO_GAME_LISTS).map((source) => [
      source,
      gameListOf(source, variantOf('home/game-grid', source)),
    ]),
  ),
)

/** 点击轮播图或营销图：活动详情页完成前先跳到优惠页 */
function onOpenPromotion() {
  router.push({ name: 'bonuses' })
}

// ===== PWA 下载条 =====

/** 浏览器的安装提示事件（只有 Chromium 系浏览器支持，lib.dom 中没有它的类型） */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
}

/** 用户关闭下载条后，本次访问内不再显示 */
const pwaClosed = ref(false)
let installPrompt: BeforeInstallPromptEvent | null = null

function onBeforeInstallPrompt(event: Event) {
  // 阻止浏览器自带的安装提示，改为点击下载条时再弹出
  event.preventDefault()
  installPrompt = event as BeforeInstallPromptEvent
}

onMounted(() => window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt))
onBeforeUnmount(() => window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt))

/**
 * 顶部下载条和底部下载栏都走这里：弹出 PWA 安装提示。
 * 浏览器不支持安装提示时（如 iOS Safari）暂不处理；有原生安装包后再按平台跳转下载地址
 */
async function onInstallApp() {
  if (!installPrompt) return
  await installPrompt.prompt()
  installPrompt = null
}

const header = computed(() =>
  pageLayout.visibleHome.header.filter(
    (item) => !(pwaClosed.value && item.widget === 'home/pwa-banner'),
  ),
)

// ===== 顶部导航栏 =====

/** 语言选择页完成前，点击语言按钮依次切换到下一种语言 */
function onChangeLanguage() {
  const index = LOCALES.findIndex((item) => item.name === localeStore.locale)
  const next = LOCALES[(index + 1) % LOCALES.length]
  if (next) localeStore.setLocale(next.name)
}

function onDeposit() {
  router.push({ name: 'deposit-full' })
}

// ===== 快捷入口 =====

/** 快捷入口的 key 与页面路由的对应；VIP 和提现页面完成后再补上 */
const QUICK_ENTRY_ROUTES: Record<string, string> = {
  deposit: 'deposit-full',
  bonus: 'bonuses',
}

function onOpenQuickEntry(key: string) {
  const name = QUICK_ENTRY_ROUTES[key]
  if (name) router.push({ name })
}
</script>

<template>
  <HomeFeature
    :header="header"
    :modules="pageLayout.visibleHome.modules"
    :account="session.account"
    :register-bonus="registerBonus"
    :banners="banners"
    :promos="promos"
    :winners="DEMO_WINNERS"
    :unread-notices="DEMO_UNREAD_NOTICES"
    :jackpot="DEMO_JACKPOT"
    :ranking="DEMO_RANKING"
    :video="video"
    :provider-logos="DEMO_PROVIDER_LOGOS"
    :payment-methods="paymentMethods"
    :socials="DEMO_SOCIALS"
    :certifications="DEMO_CERTIFICATIONS"
    :partners="DEMO_PARTNERS"
    :app-version="DEMO_APP_VERSION"
    :categories="categories"
    :category-kind="categoryNav.kind"
    :showcase="showcase"
    :providers="DEMO_PROVIDERS"
    :card-categories="cardCategories"
    :game-lists="gameLists"
    :previews="previews"
    :focus="layoutFocus.target"
    @open-banner="onOpenPromotion"
    @open-promo="onOpenPromotion"
    @install-app="onInstallApp"
    @download-app="onInstallApp"
    @close-pwa="pwaClosed = true"
    @login="session.signInDemo"
    @register="session.signInDemo"
    @deposit="onDeposit"
    @change-language="onChangeLanguage"
    @open-menu="drawer.open"
    @open-quick-entry="onOpenQuickEntry"
    @open-profile="router.push({ name: 'profile' })"
  />
</template>
