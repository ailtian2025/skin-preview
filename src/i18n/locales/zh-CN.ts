/**
 * 简体中文文案，也是默认语言和回退语言：其他语言缺少的文案会显示这里的内容。
 * 这份文件的结构就是所有语言的类型（MessageSchema），新增文案先加在这里。
 */
const messages = {
  brand: {
    name: 'Penguin',
    tagline: 'Games',
  },
  nav: {
    home: '首页',
    bonuses: '优惠',
    share: '分享',
    deposit: '充值',
    profile: '我的',
  },
  common: {
    placeholderHint: '页面内容待设计',
  },
  drawer: {
    title: '菜单',
    close: '关闭菜单',
    placeholder: '菜单内容待设计',
    account: {
      balance: '账户余额',
      deposit: '充值',
    },
    games: {
      title: '热门游戏',
      subtitle: '从 2000 多款游戏中精选',
    },
    activities: {
      lucky: '幸运',
      vip: 'VIP',
      redeem: '兑换',
      spin: '转盘',
      affiliate: '推广',
      promotions: '优惠',
      events: '活动',
      bonus: '奖金',
    },
    support: '在线客服',
    links: {
      security: '安全',
      favorites: '收藏',
      invite: '邀请',
      promotion: '优惠',
    },
  },
  shell: {
    session: '登录状态',
    loggedIn: '已登录',
    loggedOut: '未登录',
    categoryNav: '分类导航',
    providerCategories: '厂商分类',
    gameCategories: '游戏分类',
    themeSchemes: {
      dark: '暗色主题',
      light: '亮色主题',
    },
    themeEmpty: '暂无',
    language: '语言',
    pageLayout: '页面布局',
    layoutSection: '公共部件',
    homeSection: '首页模块',
    homeGroups: {
      header: '顶部区（吸顶）',
      modules: '内容模块',
    },
    homeEmpty: '首页还没有模块',
    drawerSection: '抽屉配置',
    drawerEmpty: '暂无内容模块',
    contentModules: '内容模块',
    pageSection: '页面配置',
    pageEmpty: '当前页面暂无配置',
    variant: '样式',
    widgetLayout: '布局',
    width: '宽度',
    variantN: '样式 {n}',
    moveUp: '上移',
    moveDown: '下移',
    collapse: '收起',
    groupModules: '组内模块',
  },
  home: {
    notice: {
      label: '公告',
      search: '搜索',
    },
    quickEntry: {
      deposit: '充值',
      bonus: '优惠',
      vip: 'VIP',
      withdraw: '提现',
    },
    account: {
      group: '账户与快捷入口',
      userId: 'ID:{id}',
      balance: '账户余额',
    },
    jackpot: {
      title: '奖池',
    },
    categoryNav: {
      popular: '热门',
      gameTitle: '游戏分类',
      providerTitle: '厂商分类',
      prev: '上一页',
      next: '下一页',
      slots: '老虎机',
      fishing: '捕鱼',
      live: '真人娱乐',
    },
    ranking: {
      title: '中奖排行',
      /** 左侧面板中的组名 */
      group: '排行榜',
      /** 领奖台上的名次标记 */
      mark: 'NO{rank}',
      /** 名次列表的表头 */
      headers: {
        rank: '排名',
        user: '用户',
        amount: '奖金',
      },
    },
    video: {
      play: '播放视频',
    },
    download: {
      title: '下载 App',
      description: '“在手机上安装 App，享受更便捷的服务和更出色的体验。”',
      android: '安卓应用',
      ios: 'iOS 应用',
      tag: '每天都有奖励！',
      caption: '应用下载',
      androidName: '安卓版',
      iosName: 'iOS 版',
    },
    games: {
      hot: '热门',
      hotGroup: '热门游戏',
      pg: 'PG',
      pgGroup: 'PG 游戏',
      tada: 'TaDa',
      tadaGroup: 'TaDa 游戏',
      viewAll: '查看全部',
      loadMore: '加载更多',
    },
    showcase: {
      cards: '棋牌',
      fishing: '捕鱼',
      sports: '体育',
      live: '真人',
      slot: '老虎机',
    },
    header: {
      pwaMessage: '下载我们的 App，赢取超级大奖！',
      pwaAction: '下载 App',
      close: '关闭',
      menu: '菜单',
      language: '切换语言',
      login: '登录',
      register: '注册',
      deposit: '充值',
    },
    footer: {
      contact: '联系我们',
      certifications: '官方认证',
      license:
        'Penguin.Game 由 Dubet N.V. 运营，公司注册号 10692，注册地址为库拉索 Zuikertuintjeweg Z/N（Zuikertuin Tower），并获得库拉索政府的许可与授权。8UBET.COM 依据 Gaming Services Provider, N.V. 的主牌照运营。牌照号：GLH-OCCHKTW0672852023',
      copyright: '© {year} {brand} - 保留所有权利。',
      version: '版本：{version}',
    },
  },
  theme: {
    names: {
      'olive-green': '橄榄绿',
      'goldshine-green': '金辉绿',
      'lime-green': '青柠绿',
    },
  },
  widgets: {
    common: {
      drawer: {
        name: '抽屉',
        layouts: {
          left: '左弹出',
          right: '右弹出',
        },
      },
      'module-frame': {
        name: '模块外框',
      },
      'module-placeholder': {
        name: '占位模块',
      },
      'tab-bar': {
        name: '底部导航',
      },
    },
    drawer: {
      account: {
        name: '账户栏',
      },
      'activity-grid': {
        name: '活动入口',
      },
      'game-card': {
        name: '游戏卡片',
      },
      jackpot: {
        name: '奖池',
      },
      'link-list': {
        name: '快捷链接',
      },
      'social-bar': {
        name: '社交账号栏',
      },
    },
    home: {
      'pwa-banner': {
        name: 'PWA 下载条',
      },
      'top-nav': {
        name: '顶部导航栏',
      },
      'banner-carousel': {
        name: '主轮播',
      },
      'promo-grid': {
        name: '营销图',
      },
      'notice-bar': {
        name: '公告与搜索',
      },
      'account-info': {
        name: '账户信息',
      },
      'quick-entry': {
        name: '快捷入口',
      },
      jackpot: {
        name: '奖池',
      },
      'category-nav': {
        name: '分类导航',
      },
      'game-grid-nav': {
        name: '标题栏',
      },
      'custom-cards': {
        name: '自定义卡片',
        layouts: {
          '1-3': '1 大 + 3 小',
          '1-4': '1 横幅 + 4 小',
          '2-3': '2 中 + 3 小',
        },
      },
      'provider-cards': {
        name: '热门厂商',
        layouts: {
          scroll: '滑动',
          tile: '平铺',
        },
      },
      'category-cards': {
        name: '分类卡片',
      },
      'game-grid': {
        name: '游戏列表',
      },
      'game-grid-more': {
        name: '加载更多',
      },
      'ranking-podium': {
        name: '排行榜前三名',
      },
      'ranking-list': {
        name: '排行榜名次列表',
      },
      video: {
        name: '视频',
      },
      'provider-grid': {
        name: '厂商列表',
      },
      'download-bar': {
        name: '下载栏',
      },
      'payment-methods': {
        name: '支付方式',
      },
      'footer-contact': {
        name: '页脚联系方式',
      },
      'footer-partners': {
        name: '页脚合作徽章',
      },
      'footer-license': {
        name: '页脚牌照说明',
      },
      'footer-brand': {
        name: '页脚品牌与版权',
      },
    },
  },
}

export type MessageSchema = typeof messages

export default messages
