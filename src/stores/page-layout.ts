import { defineStore } from 'pinia'
import { computed, reactive } from 'vue'
import {
  PAGE_LAYOUT,
  type HomeLayout,
  type HomeSection,
  type PageLayoutConfig,
} from '@/config/page-layout'
import { hasVariant, isWidgetGroup, type LayoutItem } from '@/widgets/registry'

/** 在列表中（含模块组内）找到 id 对应的项，并返回它所在的列表 */
function locate(list: LayoutItem[], id: string): { list: LayoutItem[]; item: LayoutItem } | null {
  for (const item of list) {
    if (item.id === id) return { list, item }
    if (isWidgetGroup(item)) {
      const found = locate(item.children, id)
      if (found) return found
    }
  }
  return null
}

/** 只保留要显示的项；模块组只保留要显示的部件，一个都不显示时整组不渲染 */
function visibleItems(list: readonly LayoutItem[]): LayoutItem[] {
  return list.flatMap((item): LayoutItem[] => {
    if (item.enabled === false) return []
    if (!isWidgetGroup(item)) return [item]
    const children = item.children.filter((child) => child.enabled !== false)
    return children.length ? [{ ...item, children }] : []
  })
}

/**
 * 当前的页面布局：初始值来自 src/config/page-layout.ts，左侧「页面布局」面板通过这里的方法修改。
 * 页面（views）把 layout / visibleHome 传给 features，features 用 resolveWidget() 取得组件并按顺序渲染。
 * 首页的项用 id 定位，模块组内的部件也一样（id 在整个首页中唯一）。
 */
export const usePageLayoutStore = defineStore('page-layout', () => {
  const layout = reactive<PageLayoutConfig['layout']>(structuredClone(PAGE_LAYOUT.layout))
  /** 首页的全部模块（含未勾选的），按顶部区 / 内容模块分组，供左侧面板编辑 */
  const home = reactive<HomeLayout>(structuredClone(PAGE_LAYOUT.home))
  /** 首页实际渲染的模块 */
  const visibleHome = computed<HomeLayout>(() => ({
    header: home.header.filter((entry) => entry.enabled !== false),
    modules: visibleItems(home.modules),
  }))

  function setLayoutVariant(slot: keyof PageLayoutConfig['layout'], variant: number) {
    if (hasVariant(layout[slot].widget, variant)) layout[slot].variant = variant
  }

  /** 切换部件的样式；对模块组切换的是它外框的样式 */
  function setHomeVariant(section: HomeSection, id: string, variant: number) {
    const item = locate(home[section], id)?.item
    const target = item && (isWidgetGroup(item) ? item.frame : item)
    if (target && hasVariant(target.widget, variant)) target.variant = variant
  }

  /** 在所在列表内上移（offset = -1）或下移（offset = 1）一位：模块组整体移动，组内的部件只在组内移动 */
  function moveHomeItem(section: HomeSection, id: string, offset: number) {
    const found = locate(home[section], id)
    if (!found) return
    const { list } = found
    const from = list.indexOf(found.item)
    const to = from + offset
    if (to < 0 || to >= list.length) return
    const [item] = list.splice(from, 1)
    if (item) list.splice(to, 0, item)
  }

  /** 勾选 / 取消勾选：控制模块（或整个模块组）是否在首页显示 */
  function setHomeEnabled(section: HomeSection, id: string, enabled: boolean) {
    const item = locate(home[section], id)?.item
    if (item) item.enabled = enabled
  }

  return {
    layout,
    home,
    visibleHome,
    setLayoutVariant,
    setHomeVariant,
    moveHomeItem,
    setHomeEnabled,
  }
})
