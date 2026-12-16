<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ProfileFeature from '@/features/main/tabs/profile/index.vue'
import { LOCALES, isLocale } from '@/i18n'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { useLocaleStore } from '@/stores/locale'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useSessionStore } from '@/stores/session'

const { t, locale } = useI18n()
const router = useRouter()
const pageLayout = usePageLayoutStore()
const layoutPreview = useLayoutPreviewStore()
const session = useSessionStore()
const localeStore = useLocaleStore()

const PRIVATE_MODULES = ['vip', 'sign-out']
const canShow = (id: string) => session.loggedIn || !PRIVATE_MODULES.includes(id)
const modules = computed(() => pageLayout.visibleProfile.modules.filter(({ id }) => canShow(id)))
const previews = computed(() =>
  layoutPreview.previews.flatMap(({ section, id, variant, state, target }) => {
    if ((section !== 'profileHeader' && section !== 'profileModules') || !canShow(id)) return []
    const item = pageLayout.previewItem(section, id, variant, state)
    return item && 'widget' in item ? [{ target, item }] : []
  }),
)

// 账户信息来自 session，奖励、客服未读和晋级数据使用设计稿的演示值。
const demo = {
  bonus: 99,
  unread: 18,
  accountLevel: 2,
  currentLevel: 1,
  nextLevel: 2,
  progress: 21,
  criteria: [
    { key: 'deposit', amount: 0, target: 100 },
    { key: 'wager', amount: 200, target: 500 },
  ],
} as const
const integer = computed(() => new Intl.NumberFormat(locale.value))
const decimal = computed(
  () => new Intl.NumberFormat(locale.value, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
)
const vip = computed(() => ({
  progress: demo.progress,
  currentLevel: t('profile.vip.level', { level: demo.currentLevel }),
  nextLevel: t('profile.vip.level', { level: demo.nextLevel }),
  criteria: demo.criteria.map(({ key, amount, target }) => ({
    label: t(`profile.vip.${key}`),
    amount: integer.value.format(amount),
    progress: t('profile.vip.progress', {
      current: decimal.value.format(amount),
      target: decimal.value.format(target),
    }),
  })),
}))
const account = computed(() => {
  const data = session.account
  if (!data) return null
  const format = new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: data.currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
  const parts = format.formatToParts(data.balance)
  return {
    name: data.username,
    id: t('profile.account.id', { id: data.id }),
    avatar: data.avatar,
    balance: parts
      .filter(({ type }) => type !== 'currency' && type !== 'literal')
      .map(({ value }) => value)
      .join(''),
    currency: parts.find(({ type }) => type === 'currency')?.value ?? data.currency,
    bonus: integer.value.format(demo.bonus),
    level: t('profile.vip.level', { level: demo.accountLevel }),
  }
})

const unread = computed(() => (session.loggedIn ? integer.value.format(demo.unread) : undefined))
const feedback = ref('')
let feedbackTimer: ReturnType<typeof setTimeout> | undefined

function showFeedback(message: string) {
  clearTimeout(feedbackTimer)
  feedback.value = message
  feedbackTimer = setTimeout(() => (feedback.value = ''), 2400)
}

async function copyId() {
  const id = session.account?.id
  if (!id) return
  try {
    await navigator.clipboard.writeText(id)
    showFeedback(t('profile.account.copied'))
  } catch {
    showFeedback(t('profile.account.copyFailed'))
  }
}

type Panel = 'account' | 'vip' | 'support' | 'reports' | 'security' | 'language'
const panel = ref<Panel | null>(null)
const dialog = computed(() => {
  switch (panel.value) {
    case 'account':
      return { title: t('profile.account.details'), description: account.value?.id }
    case 'vip':
      return {
        title: t('profile.vip.details'),
        description: t('profile.vip.summary', {
          current: vip.value.currentLevel,
          next: vip.value.nextLevel,
        }),
      }
    case 'support':
      return { title: t('profile.menu.support'), description: t('profile.messages.support') }
    case 'reports':
      return {
        title: t('profile.menu.reports'),
        description: t(session.loggedIn ? 'profile.messages.reports' : 'profile.messages.signIn'),
      }
    case 'security':
      return {
        title: t('profile.menu.security'),
        description: t(session.loggedIn ? 'profile.messages.security' : 'profile.messages.signIn'),
      }
    case 'language':
      return {
        title: t('profile.menu.language'),
        languages: LOCALES,
        activeLocale: localeStore.locale,
      }
    default:
      return null
  }
})

function openDeposit() {
  void router.push({ name: 'deposit-full' })
}

function onSelect(key: string) {
  switch (key) {
    case 'invite':
      void router.push({ name: 'share' })
      break
    case 'sign-out':
      session.signOut()
      break
    case 'support':
    case 'reports':
    case 'security':
    case 'language':
      panel.value = key
  }
}

async function changeLanguage(name: string) {
  if (!isLocale(name)) return
  await localeStore.setLocale(name)
  panel.value = null
}

onMounted(() => window.scrollTo(0, 0))
onBeforeUnmount(() => clearTimeout(feedbackTimer))
</script>

<template>
  <ProfileFeature
    :header="pageLayout.visibleProfile.header"
    :modules="modules"
    :previews="previews"
    :account="account"
    :vip="vip"
    :unread="unread"
    :locale="localeStore.locale"
    :dialog="dialog"
    :feedback="feedback"
    @login="session.signInDemo"
    @register="session.signInDemo"
    @deposit="openDeposit"
    @copy="copyId"
    @refresh="showFeedback(t('profile.account.balanceCurrent'))"
    @account="panel = 'account'"
    @vip="panel = 'vip'"
    @select="onSelect"
    @change-language="changeLanguage"
    @dismiss="panel = null"
  />
</template>
