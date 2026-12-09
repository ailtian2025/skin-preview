import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * 主题。主题样式在 src/styles/themes/<name>.css 中定义，选择器为 [data-theme='<name>']，
 * 只作用于 App.vue 中绑定了 data-theme 的 .page 内容区，两侧控制面板不受主题影响。
 * 新增主题时在这里登记 name（与 CSS 文件名一致）和显示名称 label。
 */
export const THEMES = [
  { name: 'deep-sea-teal', label: '深海蓝绿' },
  { name: 'supreme-green', label: '至尊绿' },
] as const

export type ThemeName = (typeof THEMES)[number]['name']

export const DEFAULT_THEME: ThemeName = 'deep-sea-teal'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeName>(DEFAULT_THEME)

  function setTheme(name: ThemeName) {
    theme.value = name
  }

  return { theme, setTheme }
})
