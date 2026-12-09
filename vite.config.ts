import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import pxtorem from 'postcss-pxtorem'

// 设计稿宽度 390px：样式里按设计稿写 px，构建时换算成 rem（1rem = 设计稿 39px）。
// 根字号在 src/assets/base.css 里随屏幕宽度变化，见 html { font-size }。
const DESIGN_WIDTH = 390

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // Vue DevTools 默认关闭，页面底部不显示浮动按钮；需要时运行 npm run dev:devtools
    process.env.VUE_DEVTOOLS === 'true' && vueDevTools(),
  ],
  css: {
    postcss: {
      plugins: [
        pxtorem({
          rootValue: DESIGN_WIDTH / 10,
          propList: ['*'],
          // 根字号本身必须保持 px
          selectorBlackList: [/^html$/],
          // 1px 边框保持原样，避免缩放后发虚
          minPixelValue: 2,
          exclude: /node_modules/i,
        }),
      ],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
