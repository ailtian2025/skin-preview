<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, type FunctionalComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  isI18nText,
  isWidgetGroup,
  layoutOf,
  resolveWidget,
  type LayoutItem,
  type WidgetInstance,
} from '@/widgets/registry'
import type {
  CategoryNavEmits,
  CategoryNavItem,
  CategoryNavProps,
} from '@/widgets/home/category-nav/types'
import type {
  CustomCardsEmits,
  CustomCardsItem,
  CustomCardsPrimary,
  CustomCardsProps,
} from '@/widgets/home/custom-cards/types'
import type { GameCover, GameGridEmits, GameGridProps } from '@/widgets/home/game-grid/types'
import type {
  CategoryCard,
  CategoryCardsEmits,
  CategoryCardsProps,
} from '@/widgets/home/category-cards/types'
import type { ProviderGridEmits, ProviderGridProps } from '@/widgets/home/provider-grid/types'
import type {
  ProviderCard,
  ProviderCardsEmits,
  ProviderCardsProps,
} from '@/widgets/home/provider-cards/types'
import type { GameGridNavEmits, GameGridNavProps } from '@/widgets/home/game-grid-nav/types'
import type { GameGridMoreProps } from '@/widgets/home/game-grid-more/types'
import type { JackpotProps } from '@/widgets/home/jackpot/types'
import type { RankingPodiumProps } from '@/widgets/home/ranking-podium/types'
import type { RankingListProps } from '@/widgets/home/ranking-list/types'
import type { VideoEmits, VideoProps } from '@/widgets/home/video/types'
import type { DownloadBarEmits, DownloadPlatform } from '@/widgets/home/download-bar/types'
import type { PaymentMethodsProps } from '@/widgets/home/payment-methods/types'
import type { FooterContactEmits, FooterContactProps } from '@/widgets/home/footer-contact/types'
import type { FooterPartnersProps } from '@/widgets/home/footer-partners/types'
import type { FooterBrandProps } from '@/widgets/home/footer-brand/types'
import type { BannerCarouselEmits, BannerCarouselProps } from '@/widgets/home/banner-carousel/types'
import type { NoticeBarEmits, NoticeBarProps } from '@/widgets/home/notice-bar/types'
import type { PromoGridEmits, PromoGridProps } from '@/widgets/home/promo-grid/types'
import type { PwaBannerEmits } from '@/widgets/home/pwa-banner/types'
import type { QuickEntryEmits } from '@/widgets/home/quick-entry/types'
import type { AccountInfoEmits, AccountInfoProps } from '@/widgets/home/account-info/types'
import type { TopNavEmits, TopNavProps } from '@/widgets/home/top-nav/types'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

/**
 * 底部导航「home」页的内容视图，对应页面 src/views/main/tabs/home/index.vue。
 * 顶部区（header）吸附在页面顶部，内容模块（modules）在其下方随页面滚动；
 * 两组都按数组顺序从上到下渲染组合部件，来自页面布局配置（src/config/page-layout.ts）。
 * 内容模块中的模块组（如热门游戏）包在同一个容器里渲染，分类导航按组的 id 跳到整组；
 * 组配置了外框（frame）时，组内的部件放进外框部件的插槽，由外框决定整组的边距、背景、圆角、边框。
 *
 * 配置里只有静态参数；登录状态、余额等运行时数据由页面传入，在这里按部件补充给对应的模块，
 * 部件发出的事件也在这里转成本视图的事件交给页面处理。
 */
interface Money {
  amount: number
  /** ISO 4217 货币代码，如 BRL */
  currency: string
}

/** 一条中奖记录 */
interface Winner extends Money {
  id: string
  /** 已脱敏的用户名 */
  user: string
}

/** 主轮播或营销图的一张图 */
interface Banner {
  id: string
  image: string
  /** 图片的替代文字 */
  alt: string
}

/** 视频区的封面和视频地址 */
interface Video {
  poster: string
  src?: string
}

/**
 * 随样式变化的演示数据：页面按当前样式提供；左侧面板的缩略图按缩略图的样式另外提供（见 previews）
 */
interface VariantData {
  banners: readonly Banner[]
  promos: readonly Banner[]
  video: Video
  paymentMethods: PaymentMethodsProps['items']
  /** 各游戏分类的列表，见 props.gameLists */
  gameLists: Readonly<Record<string, GameList>>
}

/** 一个游戏分类的列表：总数和已加载的游戏 */
interface GameList {
  total: number
  games: readonly GameCover[]
}

/** 左侧面板的一张缩略图：把 item 渲染到 target（CSS 选择器）指向的格子中；data 中没有的数据用页面的 */
interface Preview {
  target: string
  item: LayoutItem
  data?: Partial<VariantData>
}

const props = defineProps<{
  header: readonly WidgetInstance[]
  modules: readonly LayoutItem[]
  /** 已登录用户的账户；未登录为 null */
  account: {
    username: string
    id: string
    avatar?: string
    balance: number
    currency: string
  } | null
  /** 注册奖励，显示在注册按钮的角标上 */
  registerBonus?: Money
  /** 主轮播图片 */
  banners: readonly Banner[]
  /** 营销图，按顺序填进所选样式的格子 */
  promos: readonly Banner[]
  /** 公告条滚动播报的中奖记录 */
  winners: readonly Winner[]
  /** 未读公告数 */
  unreadNotices: number
  /** 奖池金额 */
  jackpot: Money
  /** 中奖排行，按名次排列；amount 为金额（不带货币），user 为已脱敏的用户名 */
  ranking: readonly { id: string; user: string; amount: number; avatar: string }[]
  /** 视频区：封面和视频地址；没有地址时点击播放只发出 play-video */
  video: Video
  /** 首页底部的厂商列表（logo + 名称），点击发出 open-provider */
  providerLogos: ProviderGridProps['items']
  /** 首页底部的支付方式 logo */
  paymentMethods: PaymentMethodsProps['items']
  /** 页脚的社交账号，点击发出 open-social */
  socials: FooterContactProps['socials']
  /** 页脚的认证标志 */
  certifications: FooterContactProps['certifications']
  /** 页脚的合作徽章 */
  partners: FooterPartnersProps['items']
  /** 应用版本号，显示在页脚版权下方；不传则不显示 */
  appVersion?: string
  /** 分类导航；key 与首页某个模块的 id 相同时，点击后滚动到该模块 */
  categories: readonly CategoryNavItem[]
  /**
   * 分类导航显示的分类：game 为游戏分类，provider 为厂商分类。
   * 分类卡片显示另一种分类，决定分类卡片标题栏的标题
   */
  categoryKind: 'game' | 'provider'
  /** 自定义卡片：主卡片和小卡片，名称已翻译 */
  showcase: {
    primary: Omit<CustomCardsPrimary, 'amount'> & { amount?: Money }
    items: readonly CustomCardsItem[]
  }
  /** 热门厂商卡片：games 为厂商的游戏数，显示为「120+」；点击发出 open-provider */
  providers: readonly (Omit<ProviderCard, 'count'> & { games: number })[]
  /** 分类卡片显示的分类（与分类导航相反的一种），名称已翻译；key 与首页某个模块的 id 相同时，点击后滚动到该模块 */
  cardCategories: readonly CategoryCard[]
  /** 各游戏分类的列表，按配置项的 source 取用 */
  gameLists: Readonly<Record<string, GameList>>
  /** 左侧面板中样式选项的缩略图，面板收起时为空 */
  previews?: readonly Preview[]
  /**
   * 要定位的内容模块（模块、模块组或组内的模块）：每次传入新对象时滚动到 id 对应的模块，
   * 同一个模块再传一次新对象会再次滚动
   */
  focus?: { id: string } | null
}>()

const emit = defineEmits<{
  'install-app': []
  'close-pwa': []
  'open-menu': []
  login: []
  register: []
  deposit: []
  'change-language': []
  'open-banner': [id: string]
  'open-promo': [id: string]
  'open-notices': []
  search: []
  'open-quick-entry': [key: string]
  /** 账户信息的头像或账号 */
  'open-profile': []
  /** 分类导航或分类卡片点击的分类在首页没有对应模块（如还没有游戏区块的分类） */
  'open-category': [key: string]
  /** 标题栏的「查看全部」，参数为游戏分类（配置项的 source） */
  'view-all-games': [source: string]
  'open-game': [id: string]
  'open-showcase': [key: string]
  'open-provider': [key: string]
  'play-video': []
  /** 下载栏的下载按钮，参数为平台 */
  'download-app': [platform: DownloadPlatform]
  /** 页脚的社交账号，参数为它的 key */
  'open-social': [key: string]
}>()

const { t, locale } = useI18n()

/** 把配置里的 { i18n: key } 翻译成文字（包括数组和对象里的），部件只接收翻译好的文案 */
function translate(value: unknown): unknown {
  if (isI18nText(value)) return t(value.i18n)
  if (Array.isArray(value)) return value.map(translate)
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
  }
  return value
}

const translateProps = (props: WidgetInstance['props']) =>
  translate(props ?? {}) as Record<string, unknown>

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat(locale.value, { style: 'currency', currency }).format(amount)

/** 货币符号，如 BRL → R$ */
const currencySymbol = (currency: string) =>
  new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
  })
    .formatToParts(0)
    .find((part) => part.type === 'currency')?.value ?? currency

/** 短横线事件名转驼峰：load-more → loadMore */
type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

/** 事件名 → 监听器，转成 v-bind 可用的 onXxx 形式（如 load-more → onLoadMore） */
type Listeners<E> = {
  [K in keyof E & string as `on${Capitalize<CamelCase<K>>}`]: (
    ...args: E[K] extends unknown[] ? E[K] : never
  ) => void
}

// 随样式变化的数据（主轮播、营销图、视频、支付方式、游戏列表）写成函数：页面用 props，缩略图用缩略图的数据
const bannerCarousel = (
  data: VariantData,
): Pick<BannerCarouselProps, 'slides'> & Listeners<BannerCarouselEmits> => ({
  slides: data.banners,
  onSelect: (id) => emit('open-banner', id),
})

const promoGrid = (data: VariantData): PromoGridProps & Listeners<PromoGridEmits> => ({
  items: data.promos,
  onSelect: (id) => emit('open-promo', id),
})

const pwaBanner = computed<Listeners<PwaBannerEmits>>(() => ({
  onInstall: () => emit('install-app'),
  onClose: () => emit('close-pwa'),
}))

const topNav = computed<Pick<TopNavProps, 'balance' | 'registerBadge'> & Listeners<TopNavEmits>>(
  () => {
    const { account, registerBonus } = props
    return {
      balance: account ? formatMoney(account.balance, account.currency) : undefined,
      registerBadge: registerBonus && {
        prefix: currencySymbol(registerBonus.currency),
        text: `+${new Intl.NumberFormat(locale.value).format(registerBonus.amount)}`,
      },
      onMenu: () => emit('open-menu'),
      onLanguage: () => emit('change-language'),
      onLogin: () => emit('login'),
      onRegister: () => emit('register'),
      onDeposit: () => emit('deposit'),
    }
  },
)

const noticeBar = computed<Pick<NoticeBarProps, 'messages' | 'count'> & Listeners<NoticeBarEmits>>(
  () => ({
    // 用户名与金额之间留 3 个空格（设计稿如此）
    messages: props.winners.map((winner) => ({
      id: winner.id,
      text: `${winner.user}   ${formatMoney(winner.amount, winner.currency)}`,
    })),
    count:
      props.unreadNotices > 99
        ? '99+'
        : props.unreadNotices > 0
          ? new Intl.NumberFormat(locale.value).format(props.unreadNotices)
          : undefined,
    onOpen: () => emit('open-notices'),
    onSearch: () => emit('search'),
  }),
)

const quickEntry = computed<Listeners<QuickEntryEmits>>(() => ({
  onSelect: (key) => emit('open-quick-entry', key),
}))

/** 账户信息：已登录时提供账号、ID、头像和余额；未登录时都不传，部件显示登录、注册按钮 */
const accountInfo = computed<
  Pick<AccountInfoProps, 'account' | 'avatar' | 'userId' | 'balance'> & Listeners<AccountInfoEmits>
>(() => {
  const { account } = props
  return {
    account: account?.username,
    avatar: account?.avatar,
    userId: account ? t('home.account.userId', { id: account.id }) : undefined,
    balance: account ? formatMoney(account.balance, account.currency) : undefined,
    onProfile: () => emit('open-profile'),
    onDeposit: () => emit('deposit'),
    onLogin: () => emit('login'),
    onRegister: () => emit('register'),
  }
})

const jackpot = computed<Pick<JackpotProps, 'currency' | 'amount'>>(() => ({
  currency: currencySymbol(props.jackpot.currency),
  amount: new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }).format(
    props.jackpot.amount,
  ),
}))

/** 排行榜：前三名在 home/ranking-podium，其余在 home/ranking-list；名次补零为两位，金额保留两位小数（设计稿不带货币符号） */
const rankingEntries = computed(() => {
  const amountFormat = new Intl.NumberFormat(locale.value, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const rankFormat = new Intl.NumberFormat(locale.value, { minimumIntegerDigits: 2 })
  return props.ranking.map((entry, index) => ({
    id: entry.id,
    rank: rankFormat.format(index + 1),
    mark: t('home.ranking.mark', { rank: index + 1 }),
    name: entry.user,
    amount: amountFormat.format(entry.amount),
    avatar: entry.avatar,
  }))
})
const rankingPodium = computed<Pick<RankingPodiumProps, 'entries'>>(() => ({
  entries: rankingEntries.value.slice(0, 3),
}))
const rankingList = computed<RankingListProps>(() => ({
  entries: rankingEntries.value.slice(3),
}))

const videoBindings = (
  data: VariantData,
): Pick<VideoProps, 'poster' | 'src'> & Listeners<VideoEmits> => ({
  poster: data.video.poster,
  src: data.video.src,
  onPlay: () => emit('play-video'),
})

const providerGrid = computed<ProviderGridProps & Listeners<ProviderGridEmits>>(() => ({
  items: props.providerLogos,
  onSelect: (key) => emit('open-provider', key),
}))

const downloadBar = computed<Listeners<DownloadBarEmits>>(() => ({
  onDownload: (platform) => emit('download-app', platform),
}))

const paymentMethodsBindings = (data: VariantData): PaymentMethodsProps => ({
  items: data.paymentMethods,
})

const footerContact = computed<
  Pick<FooterContactProps, 'socials' | 'certifications'> & Listeners<FooterContactEmits>
>(() => ({
  socials: props.socials,
  certifications: props.certifications,
  onSelectSocial: (key) => emit('open-social', key),
}))

const footerPartners = computed<FooterPartnersProps>(() => ({ items: props.partners }))

/** 页脚版权：年份取当前年份 */
const footerBrand = computed<Pick<FooterBrandProps, 'copyright' | 'version'>>(() => ({
  copyright: t('home.footer.copyright', { year: new Date().getFullYear(), brand: t('brand.name') }),
  version: props.appVersion && t('home.footer.version', { version: props.appVersion }),
}))

const headerRef = ref<HTMLElement>()
const modulesRef = ref<HTMLElement>()

/** 顶部区的实际高度（关闭 PWA 下载条等会变化），吸顶模块停在它下方 */
const headerHeight = ref(0)
let headerObserver: ResizeObserver | undefined

watch(
  headerRef,
  (header) => {
    headerObserver?.disconnect()
    headerHeight.value = 0
    if (!header) return
    headerObserver = new ResizeObserver(() => {
      headerHeight.value = header.getBoundingClientRect().height
    })
    headerObserver.observe(header)
  },
  { immediate: true },
)

onBeforeUnmount(() => headerObserver?.disconnect())

/**
 * 滚动到 id 为 moduleId 的模块，顶部让出顶部区和它前面吸顶模块的高度；
 * 首页没有这个模块时返回 false
 */
function scrollToModule(moduleId: string) {
  const container = modulesRef.value
  const target = container?.querySelector<HTMLElement>(`[data-module-id="${CSS.escape(moduleId)}"]`)
  if (!container || !target) return false
  const stickyAbove = [...container.querySelectorAll<HTMLElement>('.home-module.sticky')]
    .filter(
      (el) =>
        el !== target && el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING,
    )
    .reduce((sum, el) => sum + el.getBoundingClientRect().height, 0)
  target.style.scrollMarginTop = `${headerHeight.value + stickyAbove}px`
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  return true
}

// 左侧面板选中内容模块时滚动过去；等 DOM 更新后再找（如刚勾选显示的模块）
watch(
  () => props.focus,
  (focus) => {
    if (focus) scrollToModule(focus.id)
  },
  { flush: 'post' },
)

/** 分类导航和分类卡片的点击：跳到 id 与分类 key 相同的模块，首页没有时发出 open-category */
function selectCategory(key: string) {
  if (!scrollToModule(key)) emit('open-category', key)
}

/** 分类导航：横条式的卡片形状随分类类型变化（游戏分类用斜切标签，厂商分类用直角卡片） */
const categoryNav = computed<CategoryNavProps & Listeners<CategoryNavEmits>>(() => ({
  items: props.categories,
  layout: props.categoryKind === 'game' ? 'tab' : 'tile',
  onSelect: selectCategory,
}))

/**
 * 分类卡片：卡片的分类类型与分类导航相反，标题、标题图标和卡片形状随之变化
 * （厂商分类用摇杆图标和直角卡片，游戏分类用手柄图标和斜切标签）
 */
const categoryCards = computed<
  Pick<CategoryCardsProps, 'items' | 'title' | 'layout' | 'icon'> & Listeners<CategoryCardsEmits>
>(() => {
  const providers = props.categoryKind === 'game'
  return {
    items: props.cardCategories,
    title: providers ? t('home.categoryNav.providerTitle') : t('home.categoryNav.gameTitle'),
    layout: providers ? 'tile' : 'tab',
    icon: providers ? 'joystick' : 'gamepad',
    onSelect: selectCategory,
  }
})

const formatCount = (count: number) => new Intl.NumberFormat(locale.value).format(count)

const customCards = computed<CustomCardsProps & Listeners<CustomCardsEmits>>(() => {
  const { primary, items } = props.showcase
  return {
    primary: {
      ...primary,
      amount: primary.amount && formatMoney(primary.amount.amount, primary.amount.currency),
    },
    items,
    onSelect: (key) => emit('open-showcase', key),
  }
})

const providerCards = computed<ProviderCardsProps & Listeners<ProviderCardsEmits>>(() => ({
  items: props.providers.map(({ games, ...provider }) => ({
    ...provider,
    count: `${formatCount(games)}+`,
  })),
  onSelect: (key) => emit('open-provider', key),
}))

/** 标题栏：数量取配置项 source 对应的游戏总数 */
function gameGridNav(source = ''): Pick<GameGridNavProps, 'count'> & Listeners<GameGridNavEmits> {
  const list = props.gameLists[source]
  return {
    count: list && formatCount(list.total),
    onAction: () => emit('view-all-games', source),
  }
}

/**
 * 游戏列表：取配置项 source 对应的游戏；奖池金额总是提供，是否在首格显示奖池大图由配置项的 showJackpot 决定
 */
function gameGrid(
  data: VariantData,
  source = '',
): Pick<GameGridProps, 'games' | 'jackpot'> & Listeners<GameGridEmits> {
  return {
    games: data.gameLists[source]?.games ?? [],
    jackpot: jackpot.value.amount,
    onSelect: (id) => emit('open-game', id),
  }
}

/** 游戏列表的加载进度：取配置项 source 对应的已加载数和总数；「加载更多」暂不处理 */
function gameGridMore(source = ''): Pick<GameGridMoreProps, 'loaded' | 'total'> {
  const list = props.gameLists[source]
  return { loaded: list?.games.length ?? 0, total: list?.total ?? 0 }
}

/** 部件的运行时参数和事件监听；没有列出的部件只接收配置里的参数。data 为随样式变化的数据 */
function runtimeBindings(item: WidgetInstance, data: VariantData) {
  switch (item.widget) {
    case 'home/pwa-banner':
      return pwaBanner.value
    case 'home/top-nav':
      return topNav.value
    case 'home/banner-carousel':
      return bannerCarousel(data)
    case 'home/promo-grid':
      return promoGrid(data)
    case 'home/notice-bar':
      return noticeBar.value
    case 'home/quick-entry':
      return quickEntry.value
    case 'home/account-info':
      return accountInfo.value
    case 'home/jackpot':
      return jackpot.value
    case 'home/ranking-podium':
      return rankingPodium.value
    case 'home/ranking-list':
      return rankingList.value
    case 'home/video':
      return videoBindings(data)
    case 'home/provider-grid':
      return providerGrid.value
    case 'home/download-bar':
      return downloadBar.value
    case 'home/payment-methods':
      return paymentMethodsBindings(data)
    case 'home/footer-contact':
      return footerContact.value
    case 'home/footer-partners':
      return footerPartners.value
    case 'home/footer-brand':
      return footerBrand.value
    case 'home/category-nav':
      return categoryNav.value
    case 'home/game-grid-nav':
      return gameGridNav(item.source)
    case 'home/custom-cards':
      return customCards.value
    case 'home/provider-cards':
      return providerCards.value
    case 'home/category-cards':
      return categoryCards.value
    case 'home/game-grid':
      return gameGrid(data, item.source)
    case 'home/game-grid-more':
      return gameGridMore(item.source)
    default:
      return {}
  }
}

/** 没有配置外框的模块组：组内的部件直接排列在容器里 */
const NoFrame: FunctionalComponent = (_, { slots }) => slots.default?.()

/** 部件有多种布局时，把配置项的布局（没写时为默认布局）作为 layout prop 传入 */
const layoutBinding = (item: WidgetInstance) => {
  const layout = layoutOf(item)
  return layout ? { layout } : {}
}

const bindings = (item: WidgetInstance, data: VariantData = props) => ({
  ...translateProps(item.props),
  ...layoutBinding(item),
  ...runtimeBindings(item, data),
})

/** 缩略图的部件参数：缩略图提供的数据优先，没有的用页面的 */
const previewBindings = (item: WidgetInstance, preview: Preview) =>
  bindings(item, { ...props, ...preview.data })
</script>

<template>
  <div
    v-if="header.length || modules.length"
    class="home"
    :style="{ '--home-header-height': `${headerHeight}px` }"
  >
    <!-- 吸顶写在外层容器上：样式组件按需异步加载，直接给组件根元素设定位会被覆盖 -->
    <header v-if="header.length" ref="headerRef" class="home-header">
      <component
        :is="resolveWidget(item)"
        v-for="item in header"
        :key="item.id"
        v-bind="bindings(item)"
      />
    </header>
    <div v-if="modules.length" ref="modulesRef" class="home-modules">
      <!-- 每个模块包一层：吸顶和 data-module-id（供分类导航定位）都写在容器上；模块组整组一个容器 -->
      <div
        v-for="item in modules"
        :key="item.id"
        class="home-module"
        :class="{ sticky: !isWidgetGroup(item) && item.sticky, group: isWidgetGroup(item) }"
        :data-module-id="item.id"
      >
        <component
          :is="item.frame ? resolveWidget(item.frame) : NoFrame"
          v-if="isWidgetGroup(item)"
        >
          <div v-for="child in item.children" :key="child.id" :data-module-id="child.id">
            <component :is="resolveWidget(child)" v-bind="bindings(child)" />
          </div>
        </component>
        <component :is="resolveWidget(item)" v-else v-bind="bindings(item)" />
      </div>
    </div>
  </div>
  <PagePlaceholder v-else :title="t('nav.home')" />
  <!-- 左侧面板的缩略图：格子由面板提供，defer 等面板的格子渲染完成后再挂载；渲染方式与页面上相同，不吸顶 -->
  <Teleport v-for="preview in previews" :key="preview.target" :to="preview.target" defer>
    <div class="home-preview">
      <component
        :is="preview.item.frame ? resolveWidget(preview.item.frame) : NoFrame"
        v-if="isWidgetGroup(preview.item)"
      >
        <div v-for="child in preview.item.children" :key="child.id">
          <component :is="resolveWidget(child)" v-bind="previewBindings(child, preview)" />
        </div>
      </component>
      <component
        :is="resolveWidget(preview.item)"
        v-else
        v-bind="previewBindings(preview.item, preview)"
      />
    </div>
  </Teleport>
</template>

<style scoped lang="less">
.home {
  display: flex;
  flex-direction: column;
}

/* 吸附在内容区顶部；带背景色，避免滚动的内容从下面透出来 */
.home-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  background: var(--ep-color-background-fill-body-default);
}

/* 模块之间的间距由各部件自己的外边距决定（外边距留在 .home-module 容器内） */
.home-modules {
  display: flex;
  flex-direction: column;
}

/* 模块组：没有外框时组内的模块直接纵向排列；和 .home-modules 一样用 flex，各部件的外边距相加而不合并 */
.home-module.group {
  display: flex;
  flex-direction: column;
}

/* 缩略图：垫上内容区的底色和文字色，和页面上看到的一样；用 flex 让部件的外边距留在容器内 */
.home-preview {
  display: flex;
  flex-direction: column;
  color: var(--ep-color-text-default);
  background: var(--ep-color-background-fill-body-default);
}

/* 吸顶模块：停在顶部区下方，盖住后面滚上来的模块；带背景色，连同上方间距一起遮住下面的内容 */
.home-module.sticky {
  position: sticky;
  top: var(--home-header-height, 0px);
  z-index: 9;
  background: var(--ep-color-background-fill-body-default);
}
</style>
