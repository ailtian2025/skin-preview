import { watch } from 'vue'
import { createRouter, createWebHistory, stringifyQuery } from 'vue-router'
import { LAYOUT_QUERY_KEYS, usePageLayoutStore } from '@/stores/page-layout'
import MainPage from '@/views/main/index.vue'
import HomeTab from '@/views/main/tabs/home/index.vue'

const DepositTab = () => import('@/views/main/tabs/deposit/index.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainPage,
      // 带底部导航的子页位于 views/main/tabs/<name>/；
      // name 与 src/features/main/index.vue 中导航项的 key 对应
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
        { path: 'deposit', name: 'deposit', component: DepositTab },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('@/views/main/tabs/profile/index.vue'),
        },
      ],
    },
    // 全屏入口复用充值页，直接由 App 的路由出口渲染。
    { path: '/assets/deposit', name: 'deposit-full', component: DepositTab },
    {
      path: '/activity/agent',
      name: 'agent-activity',
      component: () => import('@/views/agent-activity/index.vue'),
    },
    // 未知地址回到首页
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
})

/**
 * 左侧面板的页面布局保存在地址栏参数里（参数的解析和生成见 stores/page-layout）。
 * store 是唯一来源，地址栏只是它的镜像：面板改动后、每次跳转后，都把 store 的参数写回当前地址。
 * 用 replace 更新，不新增浏览记录；页面里的跳转（如 router.push({ name })）不需要自己带上这些参数。
 */
function syncLayoutQuery() {
  const layoutQuery = usePageLayoutStore().query
  const route = router.currentRoute.value
  const query = {
    ...Object.fromEntries(
      Object.entries(route.query).filter(([key]) => !LAYOUT_QUERY_KEYS.includes(key)),
    ),
    ...layoutQuery,
  }
  if (stringifyQuery(query) !== stringifyQuery(route.query)) {
    void router.replace({ query, hash: route.hash })
  }
}

router.afterEach((_to, _from, failure) => {
  if (!failure) syncLayoutQuery()
})
void router.isReady().then(() => watch(() => usePageLayoutStore().query, syncLayoutQuery))

export default router
