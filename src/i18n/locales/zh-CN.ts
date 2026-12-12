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
    variant: '样式',
    widgetLayout: '布局',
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
      'module-frame': {
        name: '模块外框',
        variants: {
          1: '无外框',
          2: '卡片',
          3: '描边',
          4: '通栏底色',
          5: '纹理底色',
        },
      },
      'module-placeholder': {
        name: '占位模块',
        variants: {
          1: '虚线框',
          2: '实色卡片',
        },
      },
      'tab-bar': {
        name: '底部导航',
        variants: {
          1: '凸起式',
          2: '插画式',
        },
      },
    },
    home: {
      'pwa-banner': {
        name: 'PWA 下载条',
        variants: {
          1: '默认',
        },
      },
      'top-nav': {
        name: '顶部导航栏',
        variants: {
          1: '默认',
          2: '居中式',
        },
      },
      'banner-carousel': {
        name: '主轮播',
        variants: {
          1: '默认',
          2: '通栏式',
        },
      },
      'promo-grid': {
        name: '营销图',
        variants: {
          1: '平铺 2×2',
          2: '平铺 1×2',
          3: '平铺 1×3',
          4: '上下 2+1',
          5: '左右 2+1',
        },
      },
      'notice-bar': {
        name: '公告与搜索',
        variants: {
          1: '默认',
          2: '渐变式',
        },
      },
      'account-info': {
        name: '账户信息',
        variants: {
          1: '默认',
        },
      },
      'quick-entry': {
        name: '快捷入口',
        variants: {
          1: '默认',
          2: '方块式',
        },
      },
      jackpot: {
        name: '奖池',
        variants: {
          1: '默认',
        },
      },
      'category-nav': {
        name: '分类导航',
        variants: {
          1: '默认',
          2: '横条式',
        },
      },
      'game-grid-nav': {
        name: '标题栏',
        variants: {
          1: '默认',
        },
      },
      'custom-cards': {
        name: '自定义卡片',
        variants: {
          1: '默认',
          2: '图片式',
        },
        layouts: {
          '1-3': '1 大 + 3 小',
          '1-4': '1 横幅 + 4 小',
          '2-3': '2 中 + 3 小',
        },
      },
      'provider-cards': {
        name: '热门厂商',
        variants: {
          1: '默认',
          2: '封面式',
        },
        layouts: {
          scroll: '滑动',
          tile: '平铺',
        },
      },
      'category-cards': {
        name: '分类卡片',
        variants: {
          1: '标题式',
        },
      },
      'game-grid': {
        name: '游戏列表',
        variants: {
          1: '4 列',
        },
      },
      'game-grid-more': {
        name: '加载更多',
        variants: {
          1: '默认',
        },
      },
      'ranking-podium': {
        name: '排行榜前三名',
        variants: {
          1: '默认',
          2: '方块式',
        },
      },
      'ranking-list': {
        name: '排行榜名次列表',
        variants: {
          1: '默认',
          2: '表格式',
        },
      },
      video: {
        name: '视频',
        variants: {
          1: '默认',
          2: '带外框',
        },
      },
      'provider-grid': {
        name: '厂商列表',
        variants: {
          1: '3 列',
        },
      },
      'download-bar': {
        name: '下载栏',
        variants: {
          1: '默认',
          2: '卡片式',
        },
      },
      'payment-methods': {
        name: '支付方式',
        variants: {
          1: '默认',
          2: '横滑式',
        },
      },
      'footer-contact': {
        name: '页脚联系方式',
        variants: {
          1: '默认',
        },
      },
      'footer-partners': {
        name: '页脚合作徽章',
        variants: {
          1: '默认',
        },
      },
      'footer-license': {
        name: '页脚牌照说明',
        variants: {
          1: '默认',
        },
      },
      'footer-brand': {
        name: '页脚品牌与版权',
        variants: {
          1: '默认',
        },
      },
    },
  },
}

export type MessageSchema = typeof messages

export default messages
