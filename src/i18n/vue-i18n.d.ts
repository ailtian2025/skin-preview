import type { MessageSchema } from './locales/zh-CN'

// 让 useI18n() 返回的 t() 对文案 key 提供自动补全。
// 注意：vue-i18n 的 t() 仍接受任意字符串，写错的 key 不会在 type-check 时报错，
// 只会在开发环境控制台给出 "Not found 'xxx' key" 警告，并原样显示 key。
declare module 'vue-i18n' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefineLocaleMessage extends MessageSchema {}
}
