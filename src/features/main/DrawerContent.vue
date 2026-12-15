<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  isI18nText,
  isWidgetGroup,
  layoutOf,
  resolveWidget,
  type LayoutItem,
  type WidgetInstance,
} from '@/widgets/registry'
import type { DrawerAccountEmits, DrawerAccountProps } from '@/widgets/drawer/account/types'
import type {
  DrawerGameCardEmits,
  DrawerGameCardGame,
  DrawerGameCardProps,
} from '@/widgets/drawer/game-card/types'
import type { DrawerActivityGridEmits } from '@/widgets/drawer/activity-grid/types'
import type { DrawerJackpotProps } from '@/widgets/drawer/jackpot/types'
import type { DrawerLinkListEmits } from '@/widgets/drawer/link-list/types'
import type {
  DrawerSocial,
  DrawerSocialBarEmits,
  DrawerSocialBarProps,
} from '@/widgets/drawer/social-bar/types'

/**
 * 抽屉的内容模块（页面框架 features/main 的区块）：按数组顺序从上到下渲染组合部件，来自页面布局配置的 drawerModules。
 * 模块组包在同一个容器里，配置了外框时放进外框部件的插槽。内容不满一屏时，最后一个模块的容器撑满剩余高度，
 * 部件可以自己沉到底部（如社交账号栏样式 1 用 margin-top: auto），也可以紧跟在上一个模块后面（样式 2）。
 *
 * 配置里只有静态参数；登录状态、余额、游戏、奖池金额、社交账号等运行时数据由页面传入，在这里按部件补充给对应的模块，
 * 部件发出的事件也在这里转成本区块的事件交给页面处理。
 */
interface Money {
  amount: number
  /** ISO 4217 货币代码，如 BRL */
  currency: string
}

/** 已登录的账户 */
interface DrawerAccount {
  /** 账号（手机号或用户名） */
  username: string
  /** 用户 ID */
  id: string
  /** 头像地址 */
  avatar?: string
  balance: Money
}

/** 抽屉内容用到的运行时数据 */
export interface DrawerData {
  /** 已登录时的账户；未登录为 null */
  account: DrawerAccount | null
  /** 注册奖励，显示在注册按钮的角标上；不传不显示 */
  registerBonus?: Money
  /** 游戏卡片中展示的游戏 */
  games: readonly DrawerGameCardGame[]
  /** 奖池金额 */
  jackpot: Money
  /** 社交账号 */
  socials: readonly DrawerSocial[]
}

const props = defineProps<{
  /** 要渲染的内容模块（只含要显示的） */
  modules: readonly LayoutItem[]
  data: DrawerData
}>()

const emit = defineEmits<{
  login: []
  register: []
  deposit: []
  'open-game': [id: string]
  /** 活动入口，参数为入口的 key */
  'open-activity': [key: string]
  /** 快捷链接，参数为链接的 key */
  'open-link': [key: string]
  /** 社交账号，参数为它的 key */
  'open-social': [key: string]
  /** 在线客服入口 */
  'open-support': []
}>()

const { t, locale } = useI18n()

/** 把配置里的 { i18n: key } 翻译成文字（包括数组和对象里的），部件只接收翻译好的文案 */
function translate(value: unknown): unknown {
  if (isI18nText(value)) return t(value.i18n)
  if (Array.isArray(value)) return value.map(translate)
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
  }
  return value
}

const formatMoney = ({ amount, currency }: Money) =>
  new Intl.NumberFormat(locale.value, { style: 'currency', currency }).format(amount)

/** 货币符号，如 BRL → R$ */
const currencySymbol = (currency: string) =>
  new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
  })
    .formatToParts(0)
    .find((part) => part.type === 'currency')?.value ?? currency

/** 短横线事件名转驼峰：open-game → openGame */
type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S

/** 事件名 → 监听器，转成 v-bind 可用的 onXxx 形式（如 open-game → onOpenGame） */
type Listeners<E> = {
  [K in keyof E & string as `on${Capitalize<CamelCase<K>>}`]: (
    ...args: E[K] extends unknown[] ? E[K] : never
  ) => void
}

function account(): Pick<
  DrawerAccountProps,
  'balance' | 'account' | 'avatar' | 'userId' | 'registerBadge'
> &
  Listeners<DrawerAccountEmits> {
  const { account, registerBonus } = props.data
  return {
    balance: account ? formatMoney(account.balance) : undefined,
    account: account?.username,
    avatar: account?.avatar,
    userId: account ? t('home.account.userId', { id: account.id }) : undefined,
    registerBadge: registerBonus && {
      prefix: currencySymbol(registerBonus.currency),
      text: `+${new Intl.NumberFormat(locale.value).format(registerBonus.amount)}`,
    },
    onLogin: () => emit('login'),
    onRegister: () => emit('register'),
    onDeposit: () => emit('deposit'),
  }
}

const gameCard = (): Pick<DrawerGameCardProps, 'games'> & Listeners<DrawerGameCardEmits> => ({
  games: props.data.games,
  onOpenGame: (id) => emit('open-game', id),
})

const activityGrid = (): Listeners<DrawerActivityGridEmits> => ({
  onSelect: (key) => emit('open-activity', key),
})

const jackpot = (): Pick<DrawerJackpotProps, 'currency' | 'amount'> => ({
  currency: currencySymbol(props.data.jackpot.currency),
  amount: new Intl.NumberFormat(locale.value, { maximumFractionDigits: 0 }).format(
    props.data.jackpot.amount,
  ),
})

const linkList = (): Listeners<DrawerLinkListEmits> => ({
  onSelect: (key) => emit('open-link', key),
})

const socialBar = (): Pick<DrawerSocialBarProps, 'socials'> & Listeners<DrawerSocialBarEmits> => ({
  socials: props.data.socials,
  onSelectSocial: (key) => emit('open-social', key),
  onSupport: () => emit('open-support'),
})

/** 部件的运行时参数和事件监听；没有列出的部件只接收配置里的参数 */
function runtimeBindings(item: WidgetInstance) {
  switch (item.widget) {
    case 'drawer/account':
      return account()
    case 'drawer/game-card':
      return gameCard()
    case 'drawer/activity-grid':
      return activityGrid()
    case 'drawer/jackpot':
      return jackpot()
    case 'drawer/link-list':
      return linkList()
    case 'drawer/social-bar':
      return socialBar()
    default:
      return {}
  }
}

/** 部件有多种布局时，把配置项的布局（没写时为默认布局）作为 layout prop 传入 */
const layoutBinding = (item: WidgetInstance) => {
  const layout = layoutOf(item)
  return layout ? { layout } : {}
}

const bindings = (item: WidgetInstance) => ({
  ...(translate(item.props ?? {}) as Record<string, unknown>),
  ...layoutBinding(item),
  ...runtimeBindings(item),
})

/** 没有配置外框的模块组：组内的部件直接排列在容器里 */
const NoFrame: FunctionalComponent = (_, { slots }) => slots.default?.()
</script>

<template>
  <div class="drawer-modules">
    <!-- 每个模块包一层容器，data-module-id 供定位；模块组整组一个容器 -->
    <div
      v-for="item in modules"
      :key="item.id"
      class="drawer-module"
      :class="{ group: isWidgetGroup(item) }"
      :data-module-id="item.id"
    >
      <component :is="item.frame ? resolveWidget(item.frame) : NoFrame" v-if="isWidgetGroup(item)">
        <div v-for="child in item.children" :key="child.id" :data-module-id="child.id">
          <component :is="resolveWidget(child)" v-bind="bindings(child)" />
        </div>
      </component>
      <component :is="resolveWidget(item)" v-else v-bind="bindings(item)" />
    </div>
  </div>
</template>

<style scoped lang="less">
/*
 * 模块之间相隔 10；容器至少撑满抽屉的内容区（抽屉的 .body 是纵向 flex），
 * 内容不满一屏时最后一个模块的容器撑满剩余高度，超出时随抽屉内容一起滚动
 */
.drawer-modules {
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
  gap: 10px;
}

/* 每个模块的容器都是纵向 flex：部件的外边距留在容器内，部件可以用 margin-top: auto 沉到容器底部 */
.drawer-module {
  display: flex;
  flex-direction: column;

  &:last-child {
    flex: 1 0 auto;
  }
}
</style>
