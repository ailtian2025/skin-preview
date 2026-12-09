/**
 * 简体中文文案，也是默认语言和回退语言：其他语言缺少的文案会显示这里的内容。
 * 这份文件的结构就是所有语言的类型（MessageSchema），新增文案先加在这里。
 */
const messages = {
  nav: {
    home: '首页',
    category: '分类',
    discover: '发现',
    message: '消息',
    mine: '我的',
  },
  common: {
    placeholderHint: '页面内容待设计',
  },
  shell: {
    theme: '主题',
    language: '语言',
  },
  theme: {
    names: {
      'deep-sea-teal': '深海蓝绿',
      'supreme-green': '至尊绿',
    },
  },
}

export type MessageSchema = typeof messages

export default messages
