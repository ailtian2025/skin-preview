import type { LayoutItem, WidgetConfig, WidgetInstance } from '@/widgets/registry'
import brandMark from '@/assets/brand/logo-mark.webp'
import depositIcon from '@/assets/quick-entry/icon-deposit.svg'
import bonusIcon from '@/assets/quick-entry/icon-bonus.svg'
import vipIcon from '@/assets/quick-entry/icon-vip.svg'
import withdrawIcon from '@/assets/quick-entry/icon-withdraw.svg'
import depositImage from '@/assets/quick-entry/deposit.webp'
import bonusImage from '@/assets/quick-entry/bonus.webp'
import vipImage from '@/assets/quick-entry/vip.webp'
import withdrawImage from '@/assets/quick-entry/withdraw.webp'
import depositThumb from '@/assets/quick-entry/thumb-deposit.webp'
import bonusThumb from '@/assets/quick-entry/thumb-bonus.webp'
import vipThumb from '@/assets/quick-entry/thumb-vip.webp'
import withdrawThumb from '@/assets/quick-entry/thumb-withdraw.webp'
import popularIcon from '@/assets/category/popular.svg'
import pgIcon from '@/assets/category/pg.svg'
import tadaIcon from '@/assets/category/tada.webp'
import popularGamesIcon from '@/assets/drawer/popular-games.svg'
import luckyIcon from '@/assets/drawer/activity/lucky.webp'
import vipActivityIcon from '@/assets/drawer/activity/vip.webp'
import redeemIcon from '@/assets/drawer/activity/redeem.webp'
import spinIcon from '@/assets/drawer/activity/spin.webp'
import affiliateIcon from '@/assets/drawer/activity/affiliate.webp'
import promotionsIcon from '@/assets/drawer/activity/promotions.webp'
import eventsIcon from '@/assets/drawer/activity/events.webp'
import bonusActivityIcon from '@/assets/drawer/activity/bonus.webp'
import securityIcon from '@/assets/drawer/links/security.svg'
import favoritesIcon from '@/assets/drawer/links/favorites.svg'
import inviteIcon from '@/assets/drawer/links/invite.svg'
import promotionIcon from '@/assets/drawer/links/promotion.svg'
import supportIcon from '@/assets/drawer/support.svg'

/**
 * 页面布局配置：页面由哪些组合部件组成、用哪个样式、按什么顺序排列。
 * 这里是初始值，运行时由 src/stores/page-layout.ts 维护，左侧「页面布局」面板可以切换样式、调整顺序、勾选是否显示。
 *
 * - widget：部件名，即 src/widgets/<分组>/<部件>/ 的「分组/部件」，如 'home/top-nav'
 * - variant：样式编号，即部件目录中的 <编号>.vue
 * - enabled：是否显示，默认 true；写 false 时该模块保留在面板列表中但不渲染
 * - sticky：吸顶，默认 false；只对首页内容模块有效，滚动到顶部区下方后停住
 * - source：运行时数据的来源 key（如游戏分类 'hot'），features 按它取页面提供的对应数据，不传给部件
 * - props：传给部件的参数；文案写成 { i18n: '<语言文件 key>' }（可以出现在数组、对象里），由 features 翻译
 *
 * 内容模块中可以把几个部件组成模块组：{ id, title, frame, children: [...] }。组在页面中包在同一个容器里，
 * 在面板中整体移动、显示或隐藏；组内的部件只能在组内调整顺序，不支持 sticky。
 * frame 是组的外框（如 common/module-frame），负责整组的内外边距、背景、圆角、边框，样式可在面板中切换。
 */
/**
 * 公共部件的配置：部件和样式，部件在 types.ts 中导出 LAYOUTS / WIDTH 时还可以指定布局和宽度
 * （不写时用默认值，由 features 作为 layout / width prop 传给部件）
 */
export interface SlotConfig extends WidgetConfig {
  /** 布局名，见部件 types.ts 的 LAYOUTS */
  layout?: string
  /** 宽度，容器宽度的百分比，见部件 types.ts 的 WIDTH */
  width?: number
}

export interface PageLayoutConfig {
  /** 所有底部导航子页共用、位置固定的部件；props 由页面框架（features/main）提供 */
  layout: {
    tabBar: SlotConfig
    /** 抽屉（侧边菜单）：由首页顶部导航栏的菜单按钮打开；布局为弹出方向（left / right），宽度为百分比 */
    drawer: SlotConfig
  }
  home: HomeLayout
  bonuses: BonusesLayout
  deposit: DepositLayout
  profile: ProfileLayout
  agentActivityModules: WidgetInstance[]
  /**
   * 抽屉的内容模块：按数组顺序从上到下渲染，写法与首页内容模块相同（可以有模块组），id 在抽屉中唯一；
   * 最后一个模块贴在抽屉底部（如社交账号栏）。登录状态、余额、游戏、奖池金额、社交账号等运行时数据由页面框架提供
   */
  drawerModules: LayoutItem[]
}

/** 首页由两组模块组成，每组内部按数组顺序从上到下渲染；同一部件可以出现多次，id 在整个首页中不能重复 */
export interface HomeLayout {
  /** 顶部区：吸附在页面顶部，不随内容滚动（PWA 下载条、顶部导航栏） */
  header: WidgetInstance[]
  /** 内容模块：顶部区下方，随页面滚动；可以包含模块组 */
  modules: LayoutItem[]
}

export type HomeSection = keyof HomeLayout

/** 优惠页的顶部区一起吸顶，内容模块在分类标签下方渲染 */
export interface BonusesLayout {
  header: WidgetInstance[]
  modules: WidgetInstance[]
}

export interface DepositLayout {
  header: WidgetInstance[]
  modules: WidgetInstance[]
}

export interface ProfileLayout {
  header: WidgetInstance[]
  modules: WidgetInstance[]
}

/** 可以在左侧面板中编辑的模块列表，也是它们的地址栏参数名 */
export const LAYOUT_SECTIONS = [
  'header',
  'modules',
  'bonusesHeader',
  'bonusesModules',
  'depositHeader',
  'depositModules',
  'profileHeader',
  'profileModules',
  'agentActivityModules',
  'drawerModules',
] as const
export type LayoutSection = (typeof LAYOUT_SECTIONS)[number]

export const PAGE_LAYOUT: PageLayoutConfig = {
  layout: {
    tabBar: { widget: 'common/tab-bar', variant: 1 },
    drawer: { widget: 'common/drawer', variant: 1 },
  },
  // 模块划分和占位高度参照 Figma「首页全尺寸-厂商类型」
  home: {
    // 登录状态、余额、注册奖励等运行时数据和点击事件由 features/main/tabs/home 补充
    header: [
      {
        id: 'pwa',
        widget: 'home/pwa-banner',
        variant: 1,
        props: {
          appIcon: brandMark,
          appName: { i18n: 'brand.name' },
          message: { i18n: 'home.header.pwaMessage' },
          actionLabel: { i18n: 'home.header.pwaAction' },
          closeLabel: { i18n: 'home.header.close' },
        },
      },
      {
        id: 'top-nav',
        widget: 'home/top-nav',
        variant: 1,
        props: {
          brandMark,
          brandName: { i18n: 'brand.name' },
          brandTagline: { i18n: 'brand.tagline' },
          menuLabel: { i18n: 'home.header.menu' },
          languageLabel: { i18n: 'home.header.language' },
          loginLabel: { i18n: 'home.header.login' },
          registerLabel: { i18n: 'home.header.register' },
          depositLabel: { i18n: 'home.header.deposit' },
        },
      },
    ],
    modules: [
      {
        // 轮播图片（slides）由页面提供，经 features/main/tabs/home 补充
        id: 'banner',
        widget: 'home/banner-carousel',
        variant: 1,
        props: { interval: 4000 },
      },
      {
        // 营销图图片（items）由页面提供；样式 4 为「上下 2+1」，游戏类型首页用样式 2「平铺 1×2」
        id: 'promo',
        widget: 'home/promo-grid',
        variant: 4,
      },
      {
        // 播报内容和未读数由页面提供
        id: 'notice',
        widget: 'home/notice-bar',
        variant: 1,
        props: {
          noticeLabel: { i18n: 'home.notice.label' },
          searchLabel: { i18n: 'home.notice.search' },
        },
      },
      {
        // 账户信息 + 快捷入口：没有外框，组内的部件直接排列，面板中不能切换外框样式；账户信息默认不显示
        id: 'account',
        title: { i18n: 'home.account.group' },
        children: [
          {
            // 账号、ID、头像、余额由页面按登录状态提供
            id: 'account-info',
            widget: 'home/account-info',
            variant: 1,
            enabled: false,
            props: {
              balanceLabel: { i18n: 'home.account.balance' },
              depositLabel: { i18n: 'home.header.deposit' },
              loginLabel: { i18n: 'home.header.login' },
              registerLabel: { i18n: 'home.header.register' },
            },
          },
          {
            // 入口按顺序填进格子：样式 1 为左侧竖卡、右上两张方卡、右下横卡，样式 2 为四个等宽方块；key 由页面处理点击
            id: 'quick-entry',
            widget: 'home/quick-entry',
            variant: 1,
            props: {
              entries: [
                {
                  key: 'deposit',
                  label: { i18n: 'home.quickEntry.deposit' },
                  icon: depositIcon,
                  image: depositImage,
                  thumb: depositThumb,
                },
                {
                  key: 'bonus',
                  label: { i18n: 'home.quickEntry.bonus' },
                  icon: bonusIcon,
                  image: bonusImage,
                  thumb: bonusThumb,
                },
                {
                  key: 'vip',
                  label: { i18n: 'home.quickEntry.vip' },
                  icon: vipIcon,
                  image: vipImage,
                  thumb: vipThumb,
                },
                {
                  key: 'withdraw',
                  label: { i18n: 'home.quickEntry.withdraw' },
                  icon: withdrawIcon,
                  image: withdrawImage,
                  thumb: withdrawThumb,
                },
              ],
            },
          },
        ],
      },
      {
        // 奖池金额和币种由页面提供
        id: 'jackpot',
        widget: 'home/jackpot',
        variant: 1,
        props: { title: { i18n: 'home.jackpot.title' } },
      },
      {
        // 分类列表由页面提供；点击后跳到 id 与分类 key 相同的模块；滚动到顶部区下方后吸住
        id: 'category-nav',
        widget: 'home/category-nav',
        variant: 1,
        sticky: true,
      },
      {
        // 热门游戏：标题栏、自定义卡片、游戏列表组成一组，整体移动、显示或隐藏；分类导航的「热门」跳到这里
        id: 'games-hot',
        title: { i18n: 'home.games.hotGroup' },
        // 没有外框，组内的部件直接排列（与设计稿一致），面板中不能切换外框样式
        children: [
          {
            // 游戏总数按 source 由页面提供
            id: 'hot-header',
            widget: 'home/game-grid-nav',
            variant: 1,
            source: 'hot',
            props: {
              title: { i18n: 'home.games.hot' },
              icon: popularIcon,
              actionLabel: { i18n: 'home.games.viewAll' },
            },
          },
          {
            // 卡片内容（名称、金额、图片）由页面提供
            id: 'hot-showcase',
            widget: 'home/custom-cards',
            variant: 1,
          },
          {
            // 热门厂商卡片：厂商列表由页面提供，点击发出 open-provider
            id: 'hot-providers',
            widget: 'home/provider-cards',
            variant: 1,
          },
          {
            // 游戏列表按 source 由页面提供；样式 2 在首格显示奖池大图（金额由页面提供）
            id: 'hot-games',
            widget: 'home/game-grid',
            variant: 1,
            source: 'hot',
            props: { showJackpot: true },
          },
          {
            // 加载进度和「加载更多」：数量按 source 由页面提供；点击暂不处理
            id: 'hot-more',
            widget: 'home/game-grid-more',
            variant: 1,
            source: 'hot',
            props: { label: { i18n: 'home.games.loadMore' } },
          },
        ],
      },
      {
        // PG 游戏：标题栏、游戏列表、加载更多组成一组；分类导航的「PG」跳到这里
        id: 'games-pg',
        title: { i18n: 'home.games.pgGroup' },
        children: [
          {
            id: 'pg-header',
            widget: 'home/game-grid-nav',
            variant: 1,
            source: 'pg',
            props: {
              title: { i18n: 'home.games.pg' },
              icon: pgIcon,
              actionLabel: { i18n: 'home.games.viewAll' },
            },
          },
          {
            id: 'pg-games',
            widget: 'home/game-grid',
            variant: 1,
            source: 'pg',
          },
          {
            id: 'pg-more',
            widget: 'home/game-grid-more',
            variant: 1,
            source: 'pg',
            props: { label: { i18n: 'home.games.loadMore' } },
          },
        ],
      },
      {
        // TaDa 游戏：标题栏、游戏列表、加载更多组成一组；分类导航的「TaDa」跳到这里
        id: 'games-tada',
        title: { i18n: 'home.games.tadaGroup' },
        children: [
          {
            id: 'tada-header',
            widget: 'home/game-grid-nav',
            variant: 1,
            source: 'tada',
            props: {
              title: { i18n: 'home.games.tada' },
              icon: tadaIcon,
              actionLabel: { i18n: 'home.games.viewAll' },
            },
          },
          {
            id: 'tada-games',
            widget: 'home/game-grid',
            variant: 1,
            source: 'tada',
          },
          {
            id: 'tada-more',
            widget: 'home/game-grid-more',
            variant: 1,
            source: 'tada',
            props: { label: { i18n: 'home.games.loadMore' } },
          },
        ],
      },
      {
        // 分类卡片（金辉绿设计稿「Categorias」，排在 TaDa 游戏之后）：分类列表和标题由页面提供，与分类导航相反
        // （导航是游戏分类时显示厂商分类）；点击后跳到 id 与分类 key 相同的模块；默认不显示
        id: 'category-cards',
        widget: 'home/category-cards',
        variant: 1,
        enabled: false,
        props: {
          prevLabel: { i18n: 'home.categoryNav.prev' },
          nextLabel: { i18n: 'home.categoryNav.next' },
        },
      },
      {
        // 排行榜：标题和前三名领奖台、第 4 名起的名次列表组成一组，背景渐变上下相接
        id: 'ranking',
        title: { i18n: 'home.ranking.group' },
        // 没有外框，组内的部件直接排列（与设计稿一致），面板中不能切换外框样式
        children: [
          {
            id: 'ranking-podium',
            widget: 'home/ranking-podium',
            variant: 1,
            props: { title: { i18n: 'home.ranking.title' } },
          },
          {
            // 表头只在样式 2 显示
            id: 'ranking-list',
            widget: 'home/ranking-list',
            variant: 1,
            props: {
              headers: {
                rank: { i18n: 'home.ranking.headers.rank' },
                user: { i18n: 'home.ranking.headers.user' },
                amount: { i18n: 'home.ranking.headers.amount' },
              },
            },
          },
        ],
      },
      {
        id: 'video',
        widget: 'home/video',
        variant: 1,
        props: { playLabel: { i18n: 'home.video.play' } },
      },
      {
        id: 'providers',
        widget: 'home/provider-grid',
        variant: 1,
      },
      {
        id: 'download-bar',
        widget: 'home/download-bar',
        variant: 1,
        props: {
          title: { i18n: 'home.download.title' },
          description: { i18n: 'home.download.description' },
          androidLabel: { i18n: 'home.download.android' },
          iosLabel: { i18n: 'home.download.ios' },
          tag: { i18n: 'home.download.tag' },
          actionCaption: { i18n: 'home.download.caption' },
          androidName: { i18n: 'home.download.androidName' },
          iosName: { i18n: 'home.download.iosName' },
        },
      },
      {
        id: 'payment-methods',
        widget: 'home/payment-methods',
        variant: 1,
      },
      // 页脚：联系方式、合作徽章、牌照说明、品牌与版权各自是独立模块，部件自带页脚底色，连在一起时是一整块
      {
        // 社交账号、认证标志由页面提供
        id: 'footer-contact',
        widget: 'home/footer-contact',
        variant: 1,
        props: {
          contactTitle: { i18n: 'home.footer.contact' },
          certificationTitle: { i18n: 'home.footer.certifications' },
        },
      },
      // 合作徽章由页面提供
      { id: 'footer-partners', widget: 'home/footer-partners', variant: 1 },
      {
        id: 'footer-license',
        widget: 'home/footer-license',
        variant: 1,
        props: { text: { i18n: 'home.footer.license' } },
      },
      {
        // 版权年份和版本号由页面提供
        id: 'footer-brand',
        widget: 'home/footer-brand',
        variant: 1,
        props: {
          brandMark,
          brandName: { i18n: 'brand.name' },
          brandTagline: { i18n: 'brand.tagline' },
        },
      },
    ],
  },
  bonuses: {
    header: [{ id: 'category-tabs', widget: 'bonuses/category-tabs', variant: 1 }],
    modules: [{ id: 'event-list', widget: 'bonuses/event-list', variant: 1 }],
  },
  deposit: {
    header: [{ id: 'deposit-header', widget: 'deposit/header', variant: 1 }],
    modules: [
      { id: 'channels', widget: 'deposit/channel-tabs', variant: 1 },
      { id: 'amount', widget: 'deposit/amount-fields', variant: 1 },
      { id: 'presets', widget: 'deposit/amount-presets', variant: 1 },
      { id: 'bonus', widget: 'deposit/bonus-toggle', variant: 1 },
      { id: 'submit', widget: 'deposit/submit', variant: 1 },
    ],
  },
  profile: {
    header: [{ id: 'account', widget: 'profile/account-card', variant: 1 }],
    modules: [
      { id: 'vip', widget: 'profile/vip-card', variant: 1 },
      {
        id: 'support',
        widget: 'profile/menu-list',
        variant: 1,
        props: {
          title: { i18n: 'profile.menu.support' },
          entries: [
            { key: 'support', label: { i18n: 'profile.menu.support' }, accent: true },
          ],
        },
      },
      {
        id: 'settings',
        widget: 'profile/menu-list',
        variant: 1,
        props: {
          entries: [
            { key: 'reports', label: { i18n: 'profile.menu.reports' } },
            { key: 'invite', label: { i18n: 'profile.menu.invite' } },
            { key: 'security', label: { i18n: 'profile.menu.security' } },
            { key: 'language', label: { i18n: 'profile.menu.language' } },
          ],
        },
      },
      {
        id: 'sign-out',
        widget: 'profile/menu-list',
        variant: 1,
        props: {
          title: { i18n: 'profile.menu.signOut' },
          centered: true,
          entries: [{ key: 'sign-out', label: { i18n: 'profile.menu.signOut' } }],
        },
      },
    ],
  },
  agentActivityModules: [{ id: 'campaign', widget: 'agent-activity/campaign', variant: 1 }],
  // 抽屉内容（Figma「侧边栏-未登录 / 已登录」）：账户栏、热门游戏、活动入口、奖池、快捷链接、社交账号
  drawerModules: [
    {
      // 未登录时是登录、注册按钮，已登录时是余额和充值按钮
      id: 'account',
      widget: 'drawer/account',
      variant: 1,
      props: {
        balanceLabel: { i18n: 'drawer.account.balance' },
        depositLabel: { i18n: 'drawer.account.deposit' },
        loginLabel: { i18n: 'home.header.login' },
        registerLabel: { i18n: 'home.header.register' },
      },
    },
    {
      // 游戏封面由页面提供
      id: 'games',
      widget: 'drawer/game-card',
      variant: 1,
      props: {
        title: { i18n: 'drawer.games.title' },
        subtitle: { i18n: 'drawer.games.subtitle' },
        icon: popularGamesIcon,
      },
    },
    {
      // key 由页面处理点击
      id: 'activities',
      widget: 'drawer/activity-grid',
      variant: 1,
      props: {
        entries: [
          { key: 'lucky', label: { i18n: 'drawer.activities.lucky' }, icon: luckyIcon },
          { key: 'vip', label: { i18n: 'drawer.activities.vip' }, icon: vipActivityIcon },
          { key: 'redeem', label: { i18n: 'drawer.activities.redeem' }, icon: redeemIcon },
          { key: 'spin', label: { i18n: 'drawer.activities.spin' }, icon: spinIcon },
          { key: 'affiliate', label: { i18n: 'drawer.activities.affiliate' }, icon: affiliateIcon },
          {
            key: 'promotions',
            label: { i18n: 'drawer.activities.promotions' },
            icon: promotionsIcon,
          },
          { key: 'events', label: { i18n: 'drawer.activities.events' }, icon: eventsIcon },
          { key: 'bonus', label: { i18n: 'drawer.activities.bonus' }, icon: bonusActivityIcon },
        ],
      },
    },
    {
      // 奖池金额和币种由页面提供
      id: 'jackpot',
      widget: 'drawer/jackpot',
      variant: 1,
      props: { title: { i18n: 'home.jackpot.title' } },
    },
    {
      // key 由页面处理点击
      id: 'links',
      widget: 'drawer/link-list',
      variant: 1,
      props: {
        links: [
          { key: 'security', label: { i18n: 'drawer.links.security' }, icon: securityIcon },
          { key: 'favorites', label: { i18n: 'drawer.links.favorites' }, icon: favoritesIcon },
          { key: 'invite', label: { i18n: 'drawer.links.invite' }, icon: inviteIcon },
          { key: 'promotion', label: { i18n: 'drawer.links.promotion' }, icon: promotionIcon },
        ],
      },
    },
    {
      // 社交账号由页面提供；样式 1 作为最后一个模块贴在抽屉底部，样式 2 左边带在线客服入口
      id: 'socials',
      widget: 'drawer/social-bar',
      variant: 1,
      props: { supportLabel: { i18n: 'drawer.support' }, supportIcon },
    },
  ],
}
