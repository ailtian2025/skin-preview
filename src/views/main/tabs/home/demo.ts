/**
 * 首页演示数据：接入运营配置接口前使用，图片来自 Figma 设计稿。
 * 替代文字是图片上印着的活动文字（运营内容，随图片一起由接口返回），不是界面文案，所以不进语言文件。
 */
import grid1 from '@/assets/demo/promo/grid-1.webp'
import grid2 from '@/assets/demo/promo/grid-2.webp'
import grid3 from '@/assets/demo/promo/grid-3.webp'
import grid4 from '@/assets/demo/promo/grid-4.webp'
import pair1 from '@/assets/demo/promo/pair-1.webp'
import pair2 from '@/assets/demo/promo/pair-2.webp'
import triple1 from '@/assets/demo/promo/triple-1.webp'
import triple2 from '@/assets/demo/promo/triple-2.webp'
import triple3 from '@/assets/demo/promo/triple-3.webp'
import stack1 from '@/assets/demo/promo/stack-1.webp'
import stack2 from '@/assets/demo/promo/stack-2.webp'
import stack3 from '@/assets/demo/promo/stack-3.webp'
import side1 from '@/assets/demo/promo/side-1.webp'
import side2 from '@/assets/demo/promo/side-2.webp'
import side3 from '@/assets/demo/promo/side-3.webp'
import popularIcon from '@/assets/category/popular.svg'
import rankAvatar1 from '@/assets/demo/ranking/avatar-1.webp'
import rankAvatar2 from '@/assets/demo/ranking/avatar-2.webp'
import rankAvatar3 from '@/assets/demo/ranking/avatar-3.webp'
import rankAvatarList from '@/assets/demo/ranking/avatar-list.webp'
import videoCover from '@/assets/demo/video/cover.webp'
import providerLogoPp from '@/assets/demo/provider-logos/pp.svg'
import providerLogoTada from '@/assets/demo/provider-logos/tada.webp'
import providerLogoJdb from '@/assets/demo/provider-logos/jdb.webp'
import providerLogoCp from '@/assets/demo/provider-logos/cp.webp'
import providerLogoRubyplay from '@/assets/demo/provider-logos/rubyplay.svg'
import providerLogo759 from '@/assets/demo/provider-logos/759.svg'
import providerLogoPlayson from '@/assets/demo/provider-logos/playson.svg'
import providerLogoPg from '@/assets/demo/provider-logos/pg.svg'
import providerLogoPopok from '@/assets/demo/provider-logos/popok.svg'
import paymentLinkaja from '@/assets/demo/payments/linkaja.svg'
import paymentOvo from '@/assets/demo/payments/ovo.svg'
import paymentGopay from '@/assets/demo/payments/gopay.svg'
import paymentDana from '@/assets/demo/payments/dana.svg'
import paymentQris from '@/assets/demo/payments/qris.svg'
import paymentShopeepay from '@/assets/demo/payments/shopeepay.svg'
import socialTelegram from '@/assets/demo/footer/telegram.svg'
import socialWhatsapp from '@/assets/demo/footer/whatsapp.svg'
import socialX from '@/assets/demo/footer/x.svg'
import socialInstagram from '@/assets/demo/footer/instagram.svg'
import certAge from '@/assets/demo/footer/age-18.svg'
import certGamcare from '@/assets/demo/footer/gamcare.svg'
import certGambleAware from '@/assets/demo/footer/gambleaware.webp'
import partnerOnlineCasino from '@/assets/demo/footer/online-casino-approved.svg'
import partnerCasinoLeader from '@/assets/demo/footer/casino-leader.svg'
import pgIcon from '@/assets/category/pg.svg'
import tadaIcon from '@/assets/category/tada.webp'
import jdbIcon from '@/assets/category/jdb.webp'
import gameFortuneTiger from '@/assets/demo/games/fortune-tiger.webp'
import gameGoHighSafari from '@/assets/demo/games/go-high-safari.webp'
import gameCaishenWins from '@/assets/demo/games/caishen-wins.webp'
import gameGemSaviourSword from '@/assets/demo/games/gem-saviour-sword.webp'
import gameMahjongWays2 from '@/assets/demo/games/mahjong-ways-2.webp'
import gameFortuneMouse from '@/assets/demo/games/fortune-mouse.webp'
import gameGoHighHarvest from '@/assets/demo/games/go-high-harvest.webp'
import gameGoHighPanda from '@/assets/demo/games/go-high-panda.webp'
import gameFortuneOx from '@/assets/demo/games/fortune-ox.webp'
import gameThreePirateBarrels from '@/assets/demo/games/3-pirate-barrels.webp'
import gameThreePotsRiches from '@/assets/demo/games/3pots-riches.webp'
import gameSherwoodCoins from '@/assets/demo/games/sherwood-coins.webp'
import cardsGameImage from '@/assets/demo/showcase/cards-game.webp'
import fishingIcon from '@/assets/demo/showcase/fishing.webp'
import sportsIcon from '@/assets/demo/showcase/sports.webp'
import liveIcon from '@/assets/demo/showcase/live.webp'
import pgCard from '@/assets/demo/providers/pg.webp'
import pgLogo from '@/assets/demo/providers/pg-logo.svg'
import inoutCard from '@/assets/demo/providers/inout.webp'
import inoutLogo from '@/assets/demo/providers/inout-logo.svg'
import cpCard from '@/assets/demo/providers/cp.webp'
import cpLogo from '@/assets/demo/providers/cp-logo.svg'
import jdbCard from '@/assets/demo/providers/jdb.webp'
import jdbLogo from '@/assets/demo/providers/jdb-logo.svg'

export interface DemoPromo {
  id: string
  image: string
  alt: string
}

/**
 * 营销图：各样式的格子比例不同，运营会按所选样式出图，所以按样式编号各备一组（与 Figma 各变体一致）。
 * 编号对应 src/widgets/home/promo-grid/<编号>.vue。
 */
export const DEMO_PROMOS: Readonly<Record<number, readonly DemoPromo[]>> = {
  1: [
    { id: 'share-withdrawal', image: grid1, alt: 'Özel Bonus · Çekim Paylaş Bonusu' },
    { id: 'turnover-100tl', image: grid2, alt: 'Çevrimsiz 100TL Deneme Bonusu' },
    { id: 'invite-friend', image: grid3, alt: 'Yeni Bonus · Arkadaş Davet Bonusu' },
    { id: 'play-5x', image: grid4, alt: '5x Yap 10x Çek' },
  ],
  2: [
    { id: 'vip', image: pair1, alt: 'Privilégios Membro VIP' },
    { id: 'weekly-commission', image: pair2, alt: 'Weekly Downline Commision 7%' },
  ],
  3: [
    { id: 'welcome-100', image: triple1, alt: 'Receba R$ 100 de graça' },
    { id: 'official-channel', image: triple2, alt: 'Siga o canal oficial' },
    { id: 'special-pix', image: triple3, alt: 'Especial · Receba agora R$ 100,00' },
  ],
  4: [
    { id: 'free-credit', image: stack1, alt: 'AUD 19.99 Free Credit' },
    { id: 'welcome-300', image: stack2, alt: '%300 Hoşgeldin Bonusu' },
    { id: 'roulette', image: stack3, alt: 'Play the most comfortable mobile roulette' },
  ],
  5: [
    { id: 'slot-50', image: side1, alt: '50 Slot Bonusu' },
    { id: 'new-game', image: side2, alt: 'New Game More Money' },
    { id: 'sport-35', image: side3, alt: '%35 Limitsiz Spor Bonusu' },
  ],
}

export interface DemoWinner {
  id: string
  /** 已脱敏的用户名 */
  user: string
  amount: number
  /** ISO 4217 货币代码 */
  currency: string
}

/** 公告条滚动播报的中奖记录（第一条与设计稿一致） */
export const DEMO_WINNERS: readonly DemoWinner[] = [
  { id: 'w1', user: '8*****09', amount: 10000, currency: 'BRL' },
  { id: 'w2', user: '3*****71', amount: 2580.5, currency: 'BRL' },
  { id: 'w3', user: '6*****42', amount: 18888, currency: 'BRL' },
  { id: 'w4', user: '1*****36', amount: 532.2, currency: 'BRL' },
]

/** 未读公告数（与设计稿一致） */
export const DEMO_UNREAD_NOTICES = 99

/** 奖池：待接入奖池接口，先用设计稿上的金额 */
export const DEMO_JACKPOT = { amount: 1_286_435_447_447, currency: 'BRL' }

/** 中奖排行：待接入排行榜接口，按名次排列；头像来自设计稿，第 4 名起共用一张 */
export const DEMO_RANKING: ReadonlyArray<{ id: string; user: string; amount: number; avatar: string }> = [
  { id: 'r1', user: '8*****09', amount: 12532, avatar: rankAvatar1 },
  { id: 'r2', user: '3*****71', amount: 9860.5, avatar: rankAvatar2 },
  { id: 'r3', user: '6*****42', amount: 7425, avatar: rankAvatar3 },
  { id: 'r4', user: '1*****36', amount: 232, avatar: rankAvatarList },
  { id: 'r5', user: '5*****18', amount: 198.6, avatar: rankAvatarList },
  { id: 'r6', user: '9*****57', amount: 150, avatar: rankAvatarList },
  { id: 'r7', user: '2*****83', amount: 96.4, avatar: rankAvatarList },
]

/** 视频区：待接入运营配置接口，先用设计稿上的封面，还没有视频地址 */
export const DEMO_VIDEO: { poster: string; src?: string } = { poster: videoCover }

/** 首页底部的厂商列表：待接入厂商接口。厂商名是专有名词，原样显示（与设计稿一致） */
export const DEMO_PROVIDER_LOGOS = [
  { key: 'pp', name: 'PP', logo: providerLogoPp },
  { key: 'tada', name: 'TADA', logo: providerLogoTada },
  { key: 'jdb', name: 'JDB', logo: providerLogoJdb },
  { key: 'cp', name: 'CP', logo: providerLogoCp },
  { key: 'rubyplay', name: 'Rubyplay', logo: providerLogoRubyplay },
  { key: '759', name: '759', logo: providerLogo759 },
  { key: 'playson', name: 'PLAYSON', logo: providerLogoPlayson },
  { key: 'pg', name: 'PG', logo: providerLogoPg },
  { key: 'popok', name: 'POPOK', logo: providerLogoPopok },
]

/** 首页底部的支付方式：待接入支付渠道接口，logo 来自设计稿 */
export const DEMO_PAYMENT_METHODS = [
  { key: 'linkaja', name: 'LinkAja', logo: paymentLinkaja },
  { key: 'ovo', name: 'OVO', logo: paymentOvo },
  { key: 'gopay', name: 'GoPay', logo: paymentGopay },
  { key: 'dana', name: 'DANA', logo: paymentDana },
  { key: 'qris', name: 'QRIS', logo: paymentQris },
  { key: 'shopeepay', name: 'ShopeePay', logo: paymentShopeepay },
]

/** 页脚的社交账号：待接入运营配置接口（接口会带上跳转地址） */
export const DEMO_SOCIALS = [
  { key: 'telegram', name: 'Telegram', icon: socialTelegram },
  { key: 'whatsapp', name: 'WhatsApp', icon: socialWhatsapp },
  { key: 'x', name: 'X', icon: socialX },
  { key: 'instagram', name: 'Instagram', icon: socialInstagram },
]

/** 页脚的认证标志：待接入运营配置接口 */
export const DEMO_CERTIFICATIONS = [
  { key: 'age-18', name: '18+', icon: certAge },
  { key: 'gamcare', name: 'GamCare', icon: certGamcare },
  { key: 'gambleaware', name: 'GambleAware', icon: certGambleAware },
]

/** 页脚的合作徽章：待接入运营配置接口 */
export const DEMO_PARTNERS = [
  { key: 'online-casino-approved', name: 'Online Casino Approved', logo: partnerOnlineCasino },
  { key: 'casino-leader', name: 'Casino Leader', logo: partnerCasinoLeader },
]

/** 应用版本号：待接入构建信息，先用设计稿上的版本 */
export const DEMO_APP_VERSION = '1.3.1(1P)'

/**
 * 分类导航：待接入游戏分类接口。key 与首页游戏模块的 id 相同，点击后跳到该模块。
 * 厂商名是专有名词，原样显示；「热门」等通用分类用语言文件的 key。
 */
export const DEMO_CATEGORIES: ReadonlyArray<{
  key: string
  icon: string
  label: string | { i18n: string }
}> = [
  { key: 'games-hot', icon: popularIcon, label: { i18n: 'home.categoryNav.popular' } },
  { key: 'games-pg', icon: pgIcon, label: 'PG' },
  { key: 'games-tada', icon: tadaIcon, label: 'TaDa' },
  { key: 'games-jdb', icon: jdbIcon, label: 'JDB' },
]

/**
 * 热门区的自定义卡片：待接入运营配置接口。名称用语言文件的 key，金额为奖金。
 */
export const DEMO_SHOWCASE = {
  primary: {
    key: 'cards',
    label: 'home.showcase.cards',
    amount: { amount: 38_000, currency: 'BRL' },
    image: cardsGameImage,
  },
  items: [
    { key: 'fishing', label: 'home.showcase.fishing', icon: fishingIcon },
    { key: 'sports', label: 'home.showcase.sports', icon: sportsIcon },
    { key: 'live', label: 'home.showcase.live', icon: liveIcon },
  ],
} as const

/** 热门厂商：待接入厂商接口。卡片图已含底部的厂商色渐变；games 为该厂商的游戏数 */
export const DEMO_PROVIDERS = [
  { key: 'pg', name: 'PG Games', image: pgCard, logo: pgLogo, games: 120 },
  { key: 'inout', name: 'INout Games', image: inoutCard, logo: inoutLogo, games: 120 },
  { key: 'cp', name: 'CP Games', image: cpCard, logo: cpLogo, games: 120 },
  { key: 'jdb', name: 'JDB Games', image: jdbCard, logo: jdbLogo, games: 120 },
]

/** 游戏封面：设计稿中热门、PG、TaDa 三个列表用的是同一组封面 */
const DEMO_COVERS = [
  { id: 'fortune-tiger', name: 'Fortune Tiger', image: gameFortuneTiger },
  { id: 'go-high-safari', name: 'Go High Safari', image: gameGoHighSafari },
  { id: 'caishen-wins', name: 'Caishen Wins', image: gameCaishenWins },
  { id: 'gem-saviour-sword', name: 'Gem Saviour Sword', image: gameGemSaviourSword },
  { id: 'mahjong-ways-2', name: 'Mahjong Ways 2', image: gameMahjongWays2 },
  { id: 'fortune-mouse', name: 'Fortune Mouse', image: gameFortuneMouse },
  { id: 'go-high-harvest', name: 'Go High Harvest', image: gameGoHighHarvest },
  { id: 'go-high-panda', name: 'Go High Panda', image: gameGoHighPanda },
  { id: 'go-high-safari', name: 'Go High Safari', image: gameGoHighSafari },
  { id: 'mahjong-ways-2', name: 'Mahjong Ways 2', image: gameMahjongWays2 },
  { id: 'fortune-ox', name: 'Fortune Ox', image: gameFortuneOx },
  { id: '3-pirate-barrels', name: '3 Pirate Barrels', image: gameThreePirateBarrels },
  { id: '3pots-riches', name: '3Pots Riches', image: gameThreePotsRiches },
  { id: '3-pirate-barrels', name: '3 Pirate Barrels', image: gameThreePirateBarrels },
  { id: 'caishen-wins', name: 'Caishen Wins', image: gameCaishenWins },
  { id: 'sherwood-coins', name: 'Sherwood Coins', image: gameSherwoodCoins },
]

/**
 * 各游戏分类的列表：待接入游戏列表接口（分页），key 对应配置项的 source。
 * 演示时只显示第一页（循环同一组封面），总数用设计稿上的 235。
 */
export const DEMO_GAME_LISTS: Readonly<
  Record<string, { total: number; pageSize: number; covers: typeof DEMO_COVERS }>
> = {
  hot: { total: 235, pageSize: 16, covers: DEMO_COVERS },
  pg: { total: 235, pageSize: 16, covers: DEMO_COVERS },
  tada: { total: 235, pageSize: 16, covers: DEMO_COVERS },
}
