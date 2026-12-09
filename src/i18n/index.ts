import { createI18n } from 'vue-i18n'
import zhCN, { type MessageSchema } from './locales/zh-CN'

/**
 * 支持的语言。name 与 src/i18n/locales/<name>.ts 文件名一致；
 * label 始终用该语言自己书写，任何界面语言下用户都能认出自己的语言，因此不做翻译。
 * 新增语言：复制 en-US.ts 改名翻译，在这里登记，并在 loaders 中加一行。
 */
export const LOCALES = [
  { name: 'zh-CN', label: '简体中文' },
  { name: 'en-US', label: 'English' },
  { name: 'pt-BR', label: 'Português (Brasil)' },
] as const

export type LocaleName = (typeof LOCALES)[number]['name']

export const DEFAULT_LOCALE: LocaleName = 'zh-CN'

const STORAGE_KEY = 'locale'

// 默认语言随主包加载，同时作为回退语言；其他语言在第一次切换到它时才下载
const loaders: Record<LocaleName, () => Promise<{ default: MessageSchema }>> = {
  'zh-CN': async () => ({ default: zhCN }),
  'en-US': () => import('./locales/en-US'),
  'pt-BR': () => import('./locales/pt-BR'),
}

// 启动时只有默认语言的文案，其余语言由 applyLocale() 按需加入
const initialMessages: Partial<Record<LocaleName, MessageSchema>> = { [DEFAULT_LOCALE]: zhCN }

export const i18n = createI18n({
  legacy: false,
  // 关闭模板里的全局 $t：文案必须通过 useI18n() 取得，分层规则才能由 lint 检查
  globalInjection: false,
  locale: DEFAULT_LOCALE as LocaleName,
  fallbackLocale: DEFAULT_LOCALE,
  messages: initialMessages,
})

export function isLocale(value: unknown): value is LocaleName {
  return LOCALES.some((locale) => locale.name === value)
}

/** 初始语言：用户上次选择的 → 浏览器语言 → 默认语言。 */
export function detectLocale(): LocaleName {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (isLocale(saved)) return saved

  for (const tag of navigator.languages) {
    const lower = tag.toLowerCase()
    const exact = LOCALES.find((locale) => locale.name.toLowerCase() === lower)
    if (exact) return exact.name
    // 只匹配语种，例如 en-GB → en-US、zh → zh-CN、pt-PT → pt-BR
    const language = lower.split('-')[0]
    const sameLanguage = LOCALES.find((locale) =>
      locale.name.toLowerCase().startsWith(`${language}-`),
    )
    if (sameLanguage) return sameLanguage.name
  }

  return DEFAULT_LOCALE
}

let latestRequest = 0

/**
 * 加载并切换到指定语言，同步 <html lang>。
 * 连续切换时只有最后一次生效，避免先发起、后加载完的请求把语言改回去。
 * 返回是否真正切换到了该语言：被之后的切换取代时返回 false，加载失败时抛出错误。
 */
export async function applyLocale(name: LocaleName): Promise<boolean> {
  const request = ++latestRequest

  if (!i18n.global.availableLocales.includes(name)) {
    const { default: messages } = await loaders[name]()
    i18n.global.setLocaleMessage(name, messages)
  }
  if (request !== latestRequest) return false

  i18n.global.locale.value = name
  document.documentElement.lang = name
  return true
}

/** 记住用户主动选择的语言，下次打开时使用。 */
export function rememberLocale(name: LocaleName) {
  localStorage.setItem(STORAGE_KEY, name)
}
