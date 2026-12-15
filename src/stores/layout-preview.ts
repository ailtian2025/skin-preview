import { shallowRef } from 'vue'
import { defineStore } from 'pinia'
import type { LayoutSection } from '@/config/page-layout'

/**
 * 左侧「页面布局」面板中的一张缩略图：把某个部件（或模块组）按指定样式渲染到面板里的格子中。
 * - target：格子的 CSS 选择器，页面的 features 用 <Teleport :to="target"> 把部件渲染进去
 * - section：'layout' 为公共部件（id 是槽位名，如 tabBar），否则是模块列表（首页分组或抽屉内容，id 是模块或模块组的 id）
 * - variant：要预览的样式编号；模块组预览的是外框的样式
 */
export interface LayoutPreview {
  target: string
  section: 'layout' | LayoutSection
  id: string
  variant: number
}

/**
 * 缩略图的渲染请求：面板展开某一项时由 App.vue 写入，收起时清空。
 * 缩略图由各页面自己渲染（用页面的真实数据，跟随主题、语言、登录状态）：
 * 公共部件和抽屉内容由页面框架 views/main 渲染，首页模块由 views/main/tabs/home 渲染；当前不在对应页面时格子留空，只显示样式名称。
 * 只保存在内存中，不写入地址栏。
 */
export const useLayoutPreviewStore = defineStore('layout-preview', () => {
  const previews = shallowRef<readonly LayoutPreview[]>([])

  function setPreviews(list: readonly LayoutPreview[]) {
    previews.value = list
  }

  return { previews, setPreviews }
})
