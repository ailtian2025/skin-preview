/**
 * 页面框架（抽屉）的演示数据：待接入接口，先用设计稿（Figma「侧边栏」）上的内容。
 */
import fortuneRabbit from '@/assets/demo/drawer-games/fortune-rabbit.webp'
import fortuneTiger from '@/assets/demo/drawer-games/fortune-tiger.webp'
import fortuneMouse from '@/assets/demo/drawer-games/fortune-mouse.webp'
import fortuneOx from '@/assets/demo/drawer-games/fortune-ox.webp'
import piggyGold from '@/assets/demo/drawer-games/piggy-gold.webp'
import socialTelegram from '@/assets/demo/footer/telegram.svg'
import socialWhatsapp from '@/assets/demo/footer/whatsapp.svg'
import socialFacebook from '@/assets/demo/footer/facebook.svg'
import socialX from '@/assets/demo/footer/x.svg'

/** 抽屉游戏卡片中的热门游戏：待接入游戏接口 */
export const DEMO_DRAWER_GAMES = [
  { id: 'fortune-rabbit', name: 'Fortune Rabbit', image: fortuneRabbit },
  { id: 'fortune-tiger', name: 'Fortune Tiger', image: fortuneTiger },
  { id: 'fortune-mouse', name: 'Fortune Mouse', image: fortuneMouse },
  { id: 'fortune-ox', name: 'Fortune Ox', image: fortuneOx },
  { id: 'piggy-gold', name: 'Piggy Gold', image: piggyGold },
]

/** 抽屉底部的社交账号：待接入运营配置接口 */
export const DEMO_DRAWER_SOCIALS = [
  { key: 'telegram', name: 'Telegram', icon: socialTelegram },
  { key: 'whatsapp', name: 'WhatsApp', icon: socialWhatsapp },
  { key: 'facebook', name: 'Facebook', icon: socialFacebook },
  { key: 'x', name: 'X', icon: socialX },
]

/** 奖池金额：待接入奖池接口，与首页奖池相同 */
export const DEMO_DRAWER_JACKPOT = { amount: 1_286_435_447_447, currency: 'BRL' }

/** 注册奖励：待接入活动接口，与首页顶部导航栏相同 */
export const DEMO_REGISTER_BONUS = { amount: 999, currency: 'BRL' }
