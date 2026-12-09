import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { applyLocale, detectLocale, i18n } from './i18n'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

// 先加载初始语言的文案再挂载，避免首屏先显示默认语言再跳变
applyLocale(detectLocale())
  .catch((error: unknown) => console.error('加载语言文案失败，使用默认语言', error))
  .finally(() => app.mount('#app'))
