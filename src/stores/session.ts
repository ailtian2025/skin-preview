import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

/** 已登录用户的账户信息 */
export interface Account {
  /** 余额 */
  balance: number
  /** ISO 4217 货币代码，如 BRL */
  currency: string
}

/**
 * 登录状态与账户信息。
 * 目前还没有登录接口和登录页：signInDemo() 用演示数据模拟登录，便于预览顶部导航栏的已登录样式；
 * 接入真实登录后替换 signInDemo()，其余调用方不需要改。
 */
export const useSessionStore = defineStore('session', () => {
  const account = ref<Account | null>(null)
  const loggedIn = computed(() => account.value !== null)

  function signInDemo() {
    account.value = { balance: 3542.34, currency: 'BRL' }
  }

  function signOut() {
    account.value = null
  }

  return { account, loggedIn, signInDemo, signOut }
})
