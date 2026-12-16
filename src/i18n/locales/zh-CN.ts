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
    agentActivity: '代理活动',
    deposit: '充值',
    profile: '我的',
  },
  common: {
    placeholderHint: '页面内容待设计',
    menu: '菜单',
    language: '切换语言',
  },
  agentActivity: {
    title: '邀请好友领取奖励',
    back: '返回',
    close: '关闭',
    shareTitle: '快速分享',
    linkLabel: '我的链接',
    copy: '复制邀请链接',
    teamTitle: '我的下级',
    teamSummary: '{invited} 人（{qualified} 人有效）',
    details: '详情',
    rewardsTitle: '邀请好友赢奖励',
    inviteCount: '推广 {count} 人',
    validInvites: '有效邀请',
    bonus: '奖励',
    qualificationTitle: '什么是有效推广？满足以下条件的邀请计入有效人数。',
    minimumDeposit: '受邀用户累计充值',
    minimumWager: '受邀用户累计投注',
    rulesTitle: '活动详情',
    currencyNote: '1 K 等于 1,000。',
    emptyHistory: '暂无领取记录。',
    threshold: '≥{count}',
    bonusAmount: '+{amount}',
    amountRange: '{min}–{max}',
    rules: {
      invite: '邀请好友即可领取奖励。邀请的人越多，可领取的奖励越多。',
      claim: '奖励需要手动领取。活动到期后，奖励会自动发放，并可与其他代理奖励和佣金一起使用。',
      wager: '奖励金额（不含本金）的提现要求为 0 倍有效投注。',
      account: '活动操作仅限账户持有人本人。异常操作可能导致奖励取消、扣除或冻结。',
    },
    status: {
      available: '可领取',
      claimed: '已领取',
      locked: '未解锁',
    },
    panels: {
      history: '领取记录',
      team: '邀请详情',
      reward: '邀请奖励',
      copied: '邀请链接已复制',
      'copy-error': '请手动复制邀请链接',
    },
    rewardMessages: {
      available: '已记录本次演示领取。',
      claimed: '此奖励已领取。',
      locked: '达到所需的有效邀请人数后可领取。',
    },
  },
  deposit: {
    title: '充值方式',
    close: '关闭充值页面',
    history: '充值记录',
    supportIntro: '如有疑问，请联系',
    supportLead: '我们的',
    support: '在线客服',
    supportThanks: '。谢谢！',
    online: '在线充值',
    offline: '线下充值',
    latest: '最新',
    channels: '充值渠道',
    payment: '支付方式',
    pixName: 'PIX 姓名',
    amount: '金额',
    amountRange: "{'$'}{min} - {'$'}{max}",
    invalidAmount: '请输入 {range} 范围内的有效金额，最多保留两位小数。',
    extra: '额外 +',
    gift: '赠金 +{rate}',
    presetAmounts: '快捷充值金额',
    hot: '热门',
    bonus: '参加充值赠金活动',
    total: '充值到账金额',
    submit: '立即充值',
    offlineEmpty: '暂无线下充值渠道。',
    done: '关闭',
    panel: {
      history: '暂无充值记录。',
      support: '演示环境暂未接入在线客服。',
      submit: '演示模式，未发起实际支付。',
    },
  },
  profile: {
    languageName: '简体中文',
    close: '关闭',
    account: {
      id: 'ID:{id}',
      copy: '复制账号 ID',
      copied: '账号 ID 已复制',
      copyFailed: '无法复制账号 ID',
      balance: '余额',
      bonus: '奖励',
      refresh: '刷新余额',
      balanceCurrent: '余额已是最新',
      details: '账户详情',
    },
    vip: {
      level: 'VIP {level}',
      current: '当前等级',
      criteria: '晋级条件',
      details: 'VIP 详情',
      deposit: '充值要求：',
      wager: '投注要求：',
      progress: '({current} / {target})',
      summary: '当前为 {current}，下一等级为 {next}。',
    },
    menu: {
      support: '在线客服',
      reports: '报表',
      invite: '邀请好友',
      security: '安全中心',
      language: '语言',
      signOut: '退出登录',
    },
    messages: {
      support: '演示环境暂未接入客服。',
      reports: '暂无报表记录。',
      security: '演示环境暂未开放账户安全设置。',
      signIn: '登录后可查看此内容。',
    },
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
    bonusesSection: '优惠页模块',
    depositSection: '充值页配置',
    topSection: '顶部区',
    profileSection: '我的页面配置',
    agentActivitySection: '代理活动配置',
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
    widgetState: '展示状态',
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
  bonuses: {
    tabs: {
      events: '活动',
      rebate: '返水',
      redeem: '兑换',
      history: '历史',
      pending: '待领取',
    },
    endsAt: '截止 {time}',
    status: {
      active: '进行中',
      ended: '已结束',
    },
    // 演示数据（views/main/tabs/bonuses/demo.ts）的活动文案，活动接口接入后删除
    demo: {
      firstDeposit: '首次充值',
      bonusUpTo: '奖励高达',
      invite: '邀请好友赚奖励',
      firstDepositTitle: '首充奖励',
      inviteTitle: '邀请好友奖励',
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
    'agent-activity': {
      campaign: {
        name: '代理活动',
        variants: { 1: '宝箱', 2: '红包', 3: '按钮' },
      },
    },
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
      'page-header': {
        name: '内页顶栏',
      },
      'tab-bar': {
        name: '底部导航',
      },
    },
    bonuses: {
      'category-tabs': {
        name: '分类标签',
      },
      'event-list': {
        name: '活动列表',
      },
    },
    deposit: {
      header: { name: '充值顶栏' },
      'channel-tabs': { name: '充值渠道' },
      'amount-fields': { name: '支付与金额' },
      'amount-presets': {
        name: '快捷金额',
        layouts: { 'three-columns': '三列', 'two-columns': '两列' },
      },
      'bonus-toggle': { name: '赠金开关' },
      submit: { name: '到账金额与提交' },
    },
    profile: {
      'account-card': { name: '账户栏' },
      'vip-card': { name: 'VIP 卡片', states: { regular: '普通等级', 'max-level': '满级' } },
      'menu-list': { name: '设置入口' },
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
