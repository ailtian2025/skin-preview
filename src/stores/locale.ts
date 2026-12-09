import { computed } from 'vue'
import { defineStore } from 'pinia'
import { applyLocale, i18n, rememberLocale, type LocaleName } from '@/i18n'

/**
 * 当前界面语言。语言列表 LOCALES 与文案在 src/i18n/ 中定义。
 * 当前语言只在 vue-i18n 实例里保存一份，这里只读取它；切换语言只能通过 setLocale()。
 */
export const useLocaleStore = defineStore('locale', () => {
  const locale = computed(() => i18n.global.locale.value)

  async function setLocale(name: LocaleName) {
    // 切换成功后才记住，保证存下的语言与界面一致；被后续切换取代或加载失败时都不保存
    if (await applyLocale(name)) rememberLocale(name)
  }

  return { locale, setLocale }
})
