import { ref } from 'vue'
import { defineStore } from 'pinia'

/**
 * 主题。主题样式在 src/styles/themes/<name>.css 中定义，选择器为 [data-theme='<name>']，
 * App.vue 把当前主题绑定在 <html> 上，内容区和两侧控制面板都跟随主题。
 * 新增主题时在这里登记 name（与 CSS 文件名一致）和明暗（THEME_SCHEMES），并在每种语言的 theme.names 中添加显示名称。
 */
export const THEMES = ['olive-green', 'goldshine-green', 'lime-green'] as const

export type ThemeName = (typeof THEMES)[number]

/** 主题的明暗：右侧面板按它把主题分成「暗色」「亮色」两组，组的顺序即数组顺序 */
export const SCHEMES = ['dark', 'light'] as const

export type ThemeScheme = (typeof SCHEMES)[number]

/** 每个主题的明暗，按内容区底色判断；漏登记时 type-check 报错 */
export const THEME_SCHEMES: Record<ThemeName, ThemeScheme> = {
  'olive-green': 'dark',
  'goldshine-green': 'dark',
  'lime-green': 'light',
}

export const DEFAULT_THEME: ThemeName = 'olive-green'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeName>(DEFAULT_THEME)

  function setTheme(name: ThemeName) {
    theme.value = name
  }

  return { theme, setTheme }
})
