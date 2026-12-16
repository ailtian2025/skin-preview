<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import AgentActivityFeature from '@/features/agent-activity/index.vue'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useSessionStore } from '@/stores/session'

const router = useRouter()
const { t, locale } = useI18n()
const pageLayout = usePageLayoutStore()
const previewStore = useLayoutPreviewStore()
const session = useSessionStore()

const previews = computed(() =>
  previewStore.previews.flatMap(({ section, id, variant, target }) => {
    if (section !== 'agentActivityModules') return []
    const item = pageLayout.previewItem(section, id, variant)
    return item && 'widget' in item ? [{ target, item }] : []
  }),
)

const graphicTiers = [
  [1, 10],
  [3, 50],
  [5, 100],
  [10, 500],
  [11, 1000],
  [13, 5000],
  [15, 10000],
  [20, 50000],
  [21, 100000],
  [23, 500000],
  [25, 600000],
  [30, 80000, 90000],
] as const
const buttonTiers = [
  [1, 5],
  [2, 50],
  [3, 500],
  [4, 5000],
  [5, 50000],
  [6, 80000, 90000],
] as const
const invited = 11
const qualified = 5
const claimed = ref<string[]>([])
const history = ref<string[]>([])
const panel = ref<'history' | 'team' | 'reward' | 'copied' | 'copy-error' | null>(null)
const selectedReward = ref<{ amount: string; message: string } | null>(null)

type RewardStatus = 'available' | 'claimed' | 'locked'
const numberFormat = computed(() => new Intl.NumberFormat(locale.value))
const amountFormat = computed(
  () => new Intl.NumberFormat(locale.value, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
)
const shareLink = computed(() => {
  const { href } = router.resolve({
    name: 'agent-activity',
    query: { ...pageLayout.query, ref: session.account?.id },
  })
  return new URL(href, window.location.href).href
})
const teamSummary = computed(() =>
  t('agentActivity.teamSummary', {
    invited: numberFormat.value.format(invited),
    qualified: numberFormat.value.format(qualified),
  }),
)

function formatRewards(
  tiers: readonly (readonly [number, number, number?])[],
  treatment: 'graphic' | 'button',
) {
  return tiers.map(([threshold, minimum, maximum], index) => {
    const id = `${treatment}-${threshold}`
    const firstClaimed = treatment === 'button' ? index < 2 : index === 0
    let status: RewardStatus = 'locked'
    if (firstClaimed || claimed.value.includes(id)) status = 'claimed'
    else if (threshold <= qualified) status = 'available'
    const count = numberFormat.value.format(threshold)
    const min = amountFormat.value.format(minimum)
    const amount =
      maximum === undefined
        ? treatment === 'button'
          ? t('agentActivity.bonusAmount', { amount: min })
          : min
        : t('agentActivity.amountRange', { min, max: amountFormat.value.format(maximum) })
    return {
      id,
      amount,
      status,
      threshold: t('agentActivity.threshold', { count }),
      countLabel: t('agentActivity.inviteCount', { count }),
    }
  })
}

const graphicRewards = computed(() => formatRewards(graphicTiers, 'graphic'))
const buttonRewards = computed(() => formatRewards(buttonTiers, 'button'))
const qualifications = computed(() => [
  {
    label: t('agentActivity.minimumDeposit'),
    minimum: t('agentActivity.threshold', { count: amountFormat.value.format(10) }),
  },
  {
    label: t('agentActivity.minimumWager'),
    minimum: t('agentActivity.threshold', { count: amountFormat.value.format(500) }),
  },
])

function selectReward(id: string) {
  const reward = [...graphicRewards.value, ...buttonRewards.value].find((entry) => entry.id === id)
  if (!reward) return
  if (reward.status === 'available') {
    claimed.value.push(id)
    history.value.push(reward.amount)
  }
  selectedReward.value = {
    amount: reward.amount,
    message: t(`agentActivity.rewardMessages.${reward.status}`),
  }
  panel.value = 'reward'
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareLink.value)
    panel.value = 'copied'
  } catch {
    panel.value = 'copy-error'
  }
}

async function share() {
  if (navigator.share) {
    try {
      await navigator.share({ title: t('agentActivity.title'), url: shareLink.value })
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
  }
  await copyLink()
}

function goBack() {
  if (router.options.history.state.back) router.back()
  else void router.replace({ name: 'home' })
}

onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <AgentActivityFeature
    :modules="pageLayout.visibleAgentActivityModules"
    :previews="previews"
    :share-link="shareLink"
    :team-summary="teamSummary"
    :graphic-rewards="graphicRewards"
    :button-rewards="buttonRewards"
    :qualifications="qualifications"
    :panel="panel"
    :selected-reward="selectedReward"
    :history="history"
    @back="goBack"
    @history="panel = 'history'"
    @team="panel = 'team'"
    @copy="copyLink"
    @share="share"
    @reward="selectReward"
    @dismiss="panel = null"
  />
</template>
