import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * 页面框架的抽屉（侧边菜单）是否打开。
 * 由首页顶部导航栏的菜单按钮打开（views/main/tabs/home），由页面框架（views/main）渲染和关闭；
 * 切换页面时自动关闭。只保存在内存中，不写入地址栏。
 */
export const useDrawerStore = defineStore('drawer', () => {
  const opened = ref(false)

  function open() {
    opened.value = true
  }

  function close() {
    opened.value = false
  }

  return { opened, open, close }
})
