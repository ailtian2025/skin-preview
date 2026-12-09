import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '@/views/main/index.vue'
import HomeTab from '@/views/main/tabs/home/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainPage,
      // 底部导航的五个子页，位于 views/main/tabs/<name>/；
      // name 与 src/features/layout/TabLayout.vue 中导航项的 key 对应
      children: [
        { path: '', name: 'home', component: HomeTab },
        {
          path: 'category',
          name: 'category',
          component: () => import('@/views/main/tabs/category/index.vue'),
        },
        {
          path: 'discover',
          name: 'discover',
          component: () => import('@/views/main/tabs/discover/index.vue'),
        },
        {
          path: 'message',
          name: 'message',
          component: () => import('@/views/main/tabs/message/index.vue'),
        },
        {
          path: 'mine',
          name: 'mine',
          component: () => import('@/views/main/tabs/mine/index.vue'),
        },
      ],
    },
    // 未知地址回到首页
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

export default router
