/**
 * 简体中文文案，也是默认语言和回退语言：其他语言缺少的文案会显示这里的内容。
 * 这份文件的结构就是所有语言的类型（MessageSchema），新增文案先加在这里。
 */
const messages = {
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
    theme: '主题',
    language: '语言',
    pageLayout: '页面布局',
    layoutSection: '公共部件',
    homeSection: '首页模块',
    homeEmpty: '首页还没有模块',
    variant: '样式',
    variantN: '样式 {n}',
    moveUp: '上移',
    moveDown: '下移',
  },
  home: {
    modules: {
      promo: '轮播与营销图',
      notice: '公告与搜索',
      quickActions: '快捷入口',
      jackpot: '奖池',
      categoryNav: '分类导航',
      gamesHot: '热门游戏',
      gamesPg: 'PG 游戏',
      gamesTada: 'TaDa 游戏',
      ranking: '排行榜',
      footer: '页脚',
    },
  },
  theme: {
    names: {
      'olive-green': '橄榄绿',
      'deep-sea-teal': '深海蓝绿',
      'supreme-green': '至尊绿',
    },
  },
  widgets: {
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
        2: '平铺式',
      },
    },
  },
}

export type MessageSchema = typeof messages

export default messages
