import { ref } from 'vue'
import { defineStore } from 'pinia'

/** 分类导航显示的分类：game 为游戏分类（老虎机、捕鱼等），provider 为厂商分类（PG、TaDa 等） */
export type CategoryKind = 'game' | 'provider'

/**
 * 分类导航的分类类型。两种分类共用首页同一个分类导航区域，由运营选择显示哪一种；
 * 分类卡片显示另一种：导航是游戏分类时卡片是厂商分类，反之亦然。
 * 目前还没有运营配置接口，由右侧面板的开关切换，便于预览部件在两种分类下的视图。
 * 和登录状态一样只保存在内存中，不写入地址栏。
 */
export const useCategoryNavStore = defineStore('category-nav', () => {
  const kind = ref<CategoryKind>('game')

  function setKind(value: CategoryKind) {
    kind.value = value
  }

  return { kind, setKind }
})
