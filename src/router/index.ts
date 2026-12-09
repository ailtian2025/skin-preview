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
          path: 'bonuses',
          name: 'bonuses',
          component: () => import('@/views/main/tabs/bonuses/index.vue'),
        },
        {
          path: 'share',
          name: 'share',
          component: () => import('@/views/main/tabs/share/index.vue'),
        },
        {
          path: 'deposit',
          name: 'deposit',
          component: () => import('@/views/main/tabs/deposit/index.vue'),
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('@/views/main/tabs/profile/index.vue'),
        },
      ],
    },
    // 未知地址回到首页
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

export default router
