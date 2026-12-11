import type { Component } from 'vue'

/** 底部导航栏各样式共用的数据结构：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface TabBarItem {
  key: string
  label: string
  /** 未选中图标（线框） */
  icon: Component
  /** 选中图标（实心） */
  activeIcon: Component
  /** 未选中的插画图标（图片地址）；样式 2（插画式）优先使用，没有时退回 icon，样式 1 不使用 */
  image?: string
  /** 选中的插画图标（图片地址）；没有时退回 image */
  activeImage?: string
}

export interface TabBarCenterItem {
  key: string
  /** 样式 1（凸起式）中不显示文字，label 用作无障碍名称；样式 2（插画式）中作为普通导航项显示 */
  label: string
  icon: Component
  /** 样式 2（插画式）中的插画图标，同 TabBarItem */
  image?: string
  activeImage?: string
}

export interface TabBarProps {
  /** 两侧的导航项，前一半在左侧、后一半在右侧 */
  items: ReadonlyArray<TabBarItem>
  /** 中间的导航项 */
  center: TabBarCenterItem
  active: string
}

export type TabBarEmits = {
  select: [key: string]
}
