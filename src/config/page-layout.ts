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
export interface PageLayoutConfig {
  /** 所有底部导航子页共用、位置固定的部件；props 由页面框架（features/main）提供 */
  layout: {
    tabBar: WidgetConfig
  }
  home: HomeLayout
}

/** 首页由两组模块组成，每组内部按数组顺序从上到下渲染；同一部件可以出现多次，id 在整个首页中不能重复 */
export interface HomeLayout {
  /** 顶部区：吸附在页面顶部，不随内容滚动（PWA 下载条、顶部导航栏） */
  header: WidgetInstance[]
  /** 内容模块：顶部区下方，随页面滚动；可以包含模块组 */
  modules: LayoutItem[]
}

export type HomeSection = keyof HomeLayout

export const PAGE_LAYOUT: PageLayoutConfig = {
  layout: {
    tabBar: { widget: 'common/tab-bar', variant: 1 },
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
        // 账户信息 + 快捷入口：金辉绿设计稿中放在同一块底板上（外框选「纹理底色」）；账户信息默认不显示
        id: 'account',
        title: { i18n: 'home.account.group' },
        frame: { widget: 'common/module-frame', variant: 1 },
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
        // 外框样式 1 为「无外框」，与设计稿一致；可切换为卡片、描边
        frame: { widget: 'common/module-frame', variant: 1 },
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
            // 游戏列表按 source 由页面提供
            id: 'hot-games',
            widget: 'home/game-grid',
            variant: 1,
            source: 'hot',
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
        frame: { widget: 'common/module-frame', variant: 1 },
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
        frame: { widget: 'common/module-frame', variant: 1 },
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
        // 外框样式 1 为「无外框」，与设计稿一致；可切换为卡片、描边
        frame: { widget: 'common/module-frame', variant: 1 },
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
}
