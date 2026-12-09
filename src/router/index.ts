import { createRouter, createWebHistory } from 'vue-router'
import TabLayoutView from '../views/TabLayoutView.vue'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: TabLayoutView,
      // 底部导航的五个页面；name 与 src/features/layout/TabLayout.vue 中导航项的 key 对应
      children: [
        { path: '', name: 'home', component: HomeView },
        {
          path: 'category',
          name: 'category',
          component: () => import('../views/CategoryView.vue'),
        },
        {
          path: 'discover',
          name: 'discover',
          component: () => import('../views/DiscoverView.vue'),
        },
        { path: 'message', name: 'message', component: () => import('../views/MessageView.vue') },
        { path: 'mine', name: 'mine', component: () => import('../views/MineView.vue') },
      ],
    },
    // 未知地址回到首页
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

export default router
