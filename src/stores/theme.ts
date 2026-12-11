import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * 主题。主题样式在 src/styles/themes/<name>.css 中定义，选择器为 [data-theme='<name>']，
 * 只作用于 App.vue 中绑定了 data-theme 的 .page 内容区，两侧控制面板不受主题影响。
 * 新增主题时在这里登记 name（与 CSS 文件名一致），并在每种语言的 theme.names 中添加显示名称。
 */
export const THEMES = ['olive-green', 'goldshine-green', 'deep-sea-teal', 'supreme-green'] as const

export type ThemeName = (typeof THEMES)[number]

export const DEFAULT_THEME: ThemeName = 'olive-green'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeName>(DEFAULT_THEME)

  function setTheme(name: ThemeName) {
    theme.value = name
  }

  return { theme, setTheme }
})
