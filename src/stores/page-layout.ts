import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'
import { PAGE_LAYOUT, type PageLayoutConfig } from '@/config/page-layout'
import { hasVariant, type WidgetInstance } from '@/widgets/registry'

/**
 * 当前的页面布局：初始值来自 src/config/page-layout.ts，左侧「页面布局」面板通过这里的方法修改。
 * 页面（views）把 layout / visibleHome 传给 features，features 用 resolveWidget() 取得组件并按顺序渲染。
 */
export const usePageLayoutStore = defineStore('page-layout', () => {
  const layout = reactive<PageLayoutConfig['layout']>(structuredClone(PAGE_LAYOUT.layout))
  /** 首页的全部模块（含未勾选的），供左侧面板编辑 */
  const home = ref<WidgetInstance[]>(structuredClone(PAGE_LAYOUT.home))
  /** 首页实际渲染的模块 */
  const visibleHome = computed(() => home.value.filter((entry) => entry.enabled !== false))

  function setLayoutVariant(slot: keyof PageLayoutConfig['layout'], variant: number) {
    if (hasVariant(layout[slot].widget, variant)) layout[slot].variant = variant
  }

  function setHomeVariant(id: string, variant: number) {
    const item = home.value.find((entry) => entry.id === id)
    if (item && hasVariant(item.widget, variant)) item.variant = variant
  }

  /** 上移（offset = -1）或下移（offset = 1）一位 */
  function moveHomeItem(id: string, offset: number) {
    const from = home.value.findIndex((entry) => entry.id === id)
    const to = from + offset
    if (from < 0 || to < 0 || to >= home.value.length) return
    const [item] = home.value.splice(from, 1)
    if (item) home.value.splice(to, 0, item)
  }

  /** 勾选 / 取消勾选：控制模块是否在首页显示 */
  function setHomeEnabled(id: string, enabled: boolean) {
    const item = home.value.find((entry) => entry.id === id)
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
