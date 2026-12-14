import { shallowRef } from 'vue'
import { defineStore } from 'pinia'

/** 一次定位请求：滚动到 id 对应的首页内容模块（模块、模块组或组内的模块） */
export interface LayoutFocus {
  id: string
}

/**
 * 左侧「页面布局」面板选中（展开）首页内容模块时，请求首页把该模块滚动到可见位置。
 * 由 App.vue 写入，首页 views/main/tabs/home 读取后传给 features 执行滚动；当前不在首页时不处理。
 * 每次请求都是一个新对象，重复选中同一个模块也会再次滚动。只保存在内存中，不写入地址栏。
 */
export const useLayoutFocusStore = defineStore('layout-focus', () => {
  const target = shallowRef<LayoutFocus | null>(null)

  function focusModule(id: string) {
    target.value = { id }
  }

  return { target, focusModule }
})
