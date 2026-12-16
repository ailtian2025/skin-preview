<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { resolveWidget, type WidgetInstance } from '@/widgets/registry'
import type { CampaignProps, CampaignReward } from '@/widgets/agent-activity/campaign/types'

const props = defineProps<{
  modules: readonly WidgetInstance[]
  previews: readonly { target: string; item: WidgetInstance }[]
  shareLink: string
  teamSummary: string
  graphicRewards: readonly CampaignReward[]
  buttonRewards: readonly CampaignReward[]
  qualifications: CampaignProps['qualifications']
  panel: 'history' | 'team' | 'reward' | 'copied' | 'copy-error' | null
  selectedReward: { amount: string; message: string } | null
  history: readonly string[]
}>()

const emit = defineEmits<{
  back: []
  history: []
  team: []
  copy: []
  share: []
  reward: [id: string]
  dismiss: []
}>()
const { t } = useI18n()
const dialog = useTemplateRef<HTMLDialogElement>('agent-dialog')
watch(
  () => props.panel,
  (panel) => {
    if (panel && !dialog.value?.open) dialog.value?.showModal()
    if (!panel && dialog.value?.open) dialog.value.close()
  },
  { flush: 'post' },
)

const panelTitle = computed(() => (props.panel ? t(`agentActivity.panels.${props.panel}`) : ''))

function campaignBindings(item: WidgetInstance, preview = false): CampaignProps {
  return {
    preview,
    shareTitle: t('agentActivity.shareTitle'),
    shareLink: props.shareLink,
    linkLabel: t('agentActivity.linkLabel'),
    copyLabel: t('agentActivity.copy'),
    teamTitle: t('agentActivity.teamTitle'),
    teamSummary: props.teamSummary,
    teamDetailsLabel: t('agentActivity.details'),
    rewardsTitle: t('agentActivity.rewardsTitle'),
    rewards: item.variant === 3 ? props.buttonRewards : props.graphicRewards,
    validInvitesLabel: t('agentActivity.validInvites'),
    bonusLabel: t('agentActivity.bonus'),
    statusLabels: {
      available: t('agentActivity.status.available'),
      claimed: t('agentActivity.status.claimed'),
      locked: t('agentActivity.status.locked'),
    },
    qualificationTitle: t('agentActivity.qualificationTitle'),
    qualifications: props.qualifications,
    rulesTitle: t('agentActivity.rulesTitle'),
    currencyNote: t('agentActivity.currencyNote'),
    rules: [
      t('agentActivity.rules.invite'),
      t('agentActivity.rules.claim'),
      t('agentActivity.rules.wager'),
      t('agentActivity.rules.account'),
    ],
  }
}
</script>

<template>
  <main class="agent-activity">
    <header class="activity-header">
      <button type="button" :aria-label="t('agentActivity.back')" @click="emit('back')">
        <span class="back-icon" aria-hidden="true" />
      </button>
      <h1>{{ t('agentActivity.title') }}</h1>
      <button
        type="button"
        :aria-label="t('agentActivity.panels.history')"
        @click="emit('history')"
      >
        <span class="history-icon" aria-hidden="true" />
      </button>
    </header>
    <component
      :is="resolveWidget(item)"
      v-for="item in modules"
      :key="item.id"
      v-bind="campaignBindings(item)"
      @copy="emit('copy')"
      @team="emit('team')"
      @share="emit('share')"
      @reward="emit('reward', $event)"
    />

    <dialog
      ref="agent-dialog"
      class="activity-dialog"
      aria-labelledby="activity-dialog-title"
      @cancel.prevent="emit('dismiss')"
    >
      <template v-if="panel">
        <h2 id="activity-dialog-title">{{ panelTitle }}</h2>
        <template v-if="panel === 'history'">
          <ul v-if="history.length" class="reward-history">
            <li v-for="(amount, index) in history" :key="index">{{ amount }}</li>
          </ul>
          <p v-else>{{ t('agentActivity.emptyHistory') }}</p>
        </template>
        <p v-else-if="panel === 'team'">{{ teamSummary }}</p>
        <div v-else-if="panel === 'reward' && selectedReward">
          <p class="reward-total">{{ selectedReward.amount }}</p>
          <p>{{ selectedReward.message }}</p>
        </div>
        <p v-else-if="panel === 'copy-error'" class="selectable-link">{{ shareLink }}</p>
        <button type="button" autofocus @click="emit('dismiss')">
          {{ t('agentActivity.close') }}
        </button>
      </template>
    </dialog>

    <Teleport v-for="preview in previews" :key="preview.target" :to="preview.target" defer>
      <div class="activity-preview">
        <component
          :is="resolveWidget(preview.item)"
          v-bind="campaignBindings(preview.item, true)"
        />
      </div>
    </Teleport>
  </main>
</template>

<style scoped lang="less">
@font-face {
  font-family: 'Activity Prompt';
  src: url('@/assets/deposit/fonts/prompt-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Activity Prompt';
  src: url('@/assets/deposit/fonts/prompt-semibold.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}

@font-face {
  font-family: 'Activity Prompt';
  src: url('@/assets/deposit/fonts/prompt-bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

.agent-activity,
.activity-preview {
  font-family: 'Activity Prompt', var(--ep-font-family);
  line-height: 1.5;
}

.agent-activity {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--ep-color-background-fill-surface-lowered)
    url('@/assets/agent-activity/canvas-fill.svg');
}

.activity-preview {
  text-align: start;
}

.activity-header {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 50px minmax(0, 1fr) 50px;
  align-items: center;
  min-height: 50px;
  background: var(--ep-color-background-fill-top-nav-secondary);
  box-shadow: 0 4px 14.2px var(--ep-neutral-black-black-10);

  h1 {
    overflow: hidden;
    font-size: var(--ep-font-size-xl);
    font-weight: var(--ep-font-weight-medium);
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  button {
    display: grid;
    place-items: center;
    height: 50px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--ep-color-icon-brand-primary);
      outline-offset: -2px;
    }
  }
}

.back-icon {
  width: 20px;
  height: 20px;
  background: var(--ep-color-icon-default);
  mask: url('@/assets/agent-activity/back.svg') center / contain no-repeat;
}

.history-icon {
  width: 30px;
  height: 30px;
  background: var(--ep-color-icon-default);
  mask: url('@/assets/agent-activity/history.svg') center / contain no-repeat;
}

.activity-dialog {
  width: min(342px, calc(100% - 24px));
  margin: auto;
  padding: 20px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);

  &::backdrop {
    background: var(--ep-neutral-black-black-60);
  }

  h2 {
    font-size: var(--ep-font-size-xl);
    font-weight: var(--ep-font-weight-medium);
  }

  p {
    margin-top: 8px;
    color: var(--ep-color-text-weak);
  }

  button {
    width: 100%;
    min-height: 42px;
    margin-top: 16px;
    border: 1px solid var(--ep-color-border-default);
    border-radius: var(--ep-border-radius-m);
    background: var(--ep-color-background-fill-surface-raised-l2);
    cursor: pointer;
  }
}

.activity-dialog .reward-total {
  color: var(--ep-color-text-warning);
  font-weight: var(--ep-font-weight-bold);
}

.reward-history {
  margin-top: 8px;
  padding-left: 18px;
}

.selectable-link {
  overflow-wrap: anywhere;
  user-select: text;
}
</style>
