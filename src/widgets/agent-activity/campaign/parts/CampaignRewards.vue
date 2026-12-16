<script setup lang="ts">
import { computed } from 'vue'
import shelfTop from '@/assets/agent-activity/reward-shelf-top.svg'
import shelf from '@/assets/agent-activity/reward-shelf.svg'
import shelfLine from '@/assets/agent-activity/reward-shelf-line.svg'
import envelopeShelfLine from '@/assets/agent-activity/envelope-shelf-line.svg'
import chestOpen from '@/assets/agent-activity/chest-open.png'
import chestClosed from '@/assets/agent-activity/chest-closed.png'
import chestGlow from '@/assets/agent-activity/chest-glow.svg'
import envelopeOpen from '@/assets/agent-activity/envelope-open.png'
import envelopeOpenDecoration from '@/assets/agent-activity/envelope-open-decoration.png'
import envelopeClosed from '@/assets/agent-activity/envelope-closed.png'
import envelopeGlow from '@/assets/agent-activity/envelope-glow.svg'
import buttonRow from '@/assets/agent-activity/button-row.svg'
import buttonRowFirst from '@/assets/agent-activity/button-row-first.svg'
import buttonChevron from '@/assets/agent-activity/button-chevron.svg'
import buttonChevronBright from '@/assets/agent-activity/button-chevron-bright.svg'
import type { CampaignProps, CampaignReward } from '@/widgets/agent-activity/campaign/types'

const props = defineProps<
  Pick<
    CampaignProps,
    'rewards' | 'validInvitesLabel' | 'bonusLabel' | 'statusLabels' | 'preview'
  > & {
    treatment: 'chest' | 'envelope' | 'button'
  }
>()
const emit = defineEmits<{ select: [id: string] }>()

const visibleRewards = computed(() =>
  props.preview ? props.rewards.slice(0, props.treatment === 'button' ? 2 : 4) : props.rewards,
)
const shelves = computed(() =>
  Array.from({ length: Math.ceil(visibleRewards.value.length / 4) }, (_, index) =>
    visibleRewards.value.slice(index * 4, index * 4 + 4),
  ),
)

function artwork(reward: CampaignReward, index: number) {
  if (props.treatment === 'chest') return index < 2 || reward.status === 'claimed' ? chestOpen : chestClosed
  if (index === 1) return envelopeOpenDecoration
  return reward.status !== 'locked' && index < 3 ? envelopeOpen : envelopeClosed
}
</script>

<template>
  <ol v-if="treatment === 'button'" class="button-rewards">
    <li v-for="(reward, index) in visibleRewards" :key="reward.id" class="reward-row">
      <img class="row-art" :src="index === 0 ? buttonRowFirst : buttonRow" alt="" />
      <img
        class="row-chevron"
        :src="index % 2 === 0 && index < 4 ? buttonChevronBright : buttonChevron"
        alt=""
      />
      <div class="row-threshold">
        <strong>{{ reward.threshold }}</strong>
        <span>{{ validInvitesLabel }}</span>
      </div>
      <div class="row-amount" :class="reward.status">
        <strong>{{ reward.amount }}</strong>
        <span>{{ bonusLabel }}</span>
      </div>
      <button
        v-if="reward.status !== 'locked'"
        type="button"
        class="claim"
        :disabled="reward.status === 'claimed'"
        @click="emit('select', reward.id)"
      >
        {{ statusLabels[reward.status] }}
      </button>
    </li>
  </ol>
  <div v-else class="reward-shelves" :class="treatment">
    <div v-for="(row, rowIndex) in shelves" :key="rowIndex" class="reward-shelf">
      <img class="shelf" :src="rowIndex === 0 ? shelfTop : shelf" alt="" />
      <img
        class="shelf-line"
        :class="{ 'envelope-line': treatment === 'envelope' && rowIndex < 2 }"
        :src="treatment === 'envelope' && rowIndex < 2 ? envelopeShelfLine : shelfLine"
        alt=""
      />
      <button
        v-for="(reward, index) in row"
        :key="reward.id"
        type="button"
        class="reward"
        :class="[
          reward.status,
          { featured: (rowIndex === 0 && index > 0) || (rowIndex === 1 && index === 0) },
        ]"
        :aria-label="`${reward.amount}, ${reward.countLabel}, ${statusLabels[reward.status]}`"
        @click="emit('select', reward.id)"
      >
        <span class="reward-art">
          <span
            v-if="(rowIndex === 0 && index > 0) || (rowIndex === 1 && index === 0)"
            class="light"
            :class="{ short: rowIndex === 1 }"
            aria-hidden="true"
          >
            <img :src="treatment === 'chest' ? chestGlow : envelopeGlow" alt="" />
            <span class="rays" />
          </span>
          <img class="prize" :src="artwork(reward, rowIndex * 4 + index)" alt="" />
          <img
            v-if="treatment === 'envelope' && rowIndex === 0 && index === 1"
            class="prize-decoration"
            :src="envelopeOpen"
            alt=""
          />
        </span>
        <span class="amount">{{ reward.amount }}</span>
        <span class="entry-count">{{ reward.countLabel }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="less">
.reward-shelves {
  display: grid;
  gap: 2px;
  width: 336px;
  margin: 0 auto;
}

.reward-shelf {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  min-height: 134px;
  isolation: isolate;
}

.shelf,
.shelf-line {
  position: absolute;
  z-index: -1;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.shelf {
  top: 69px;
  width: 364.018px;
  height: 67.7684px;
}

.reward-shelf:not(:first-child) .shelf {
  width: 363.981px;
  height: 67.7946px;
}

.shelf-line {
  top: 67px;
  width: 280px;
  height: 10px;

  &.envelope-line {
    width: 285.775px;
    height: 10.4512px;
  }
}

.reward {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ep-color-text-highlight-white);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: -2px;
  }
}

.reward-art {
  position: relative;
  display: grid;
  place-items: end center;
  width: 74px;
  height: 75px;
}

.prize,
.prize-decoration {
  position: relative;
  width: 54px;
  height: 54px;
  object-fit: contain;
}

.featured .prize {
  width: 74px;
  height: 74px;
}

.envelope {
  .prize,
  .prize-decoration {
    width: 63px;
    height: 50px;
  }

  .prize-decoration {
    position: absolute;
    bottom: 0;
  }
}

.light {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  transform: translate(-50%, -50%);
  pointer-events: none;

  img {
    width: 125.7px;
    height: 125.7px;
  }
}

.rays {
  position: absolute;
  width: 134px;
  height: 134px;
  background: url('@/assets/agent-activity/reward-rays.png') center / cover no-repeat;
  mask: url('@/assets/agent-activity/chest-rays-mask.svg') center / contain no-repeat;
}

.envelope .light {
  img {
    width: 126.61px;
    height: 112.61px;
  }

  .rays {
    height: 93px;
    mask-image: url('@/assets/agent-activity/envelope-rays-mask.svg');
  }

  &.short .rays {
    height: 88px;
    mask-image: url('@/assets/agent-activity/envelope-rays-short-mask.svg');
  }
}

.amount {
  display: grid;
  place-items: center;
  width: 75px;
  min-height: 26px;
  padding: 0 3px;
  background: url('@/assets/agent-activity/amount-badge.png') center / 82px 27px no-repeat;
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.1;
}

.available .amount {
  position: relative;
  isolation: isolate;

  &::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: var(--ep-color-icon-danger);
    mask: url('@/assets/agent-activity/amount-ready.png') center / 75px 26px no-repeat;
    content: '';
    mix-blend-mode: color;
  }
}

.claimed .amount,
.claimed strong {
  color: var(--ep-color-text-success);
}

.entry-count {
  max-width: 74px;
  color: var(--ep-color-text-highlight-white-weak);
  font-size: var(--ep-font-size-xs);
  line-height: 1.35;
}

.button-rewards {
  display: grid;
  gap: 8px;
  width: 330px;
  margin: 0 auto;
  padding: 4px 0 0;
  list-style: none;
}

.reward-row {
  position: relative;
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr) 74px;
  align-items: center;
  min-height: 60px;
  padding-right: 12px;
  isolation: isolate;
  text-align: center;
}

.row-art,
.row-chevron {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 0;
  height: 60px;
  pointer-events: none;
}

.row-art {
  width: 330px;
}

.row-chevron {
  width: 129.181px;
}

.row-threshold,
.row-amount {
  display: grid;
  justify-items: center;
  color: var(--ep-color-text-highlight-white-weak);
  font-size: var(--ep-font-size-xs);

  strong {
    color: var(--ep-color-text-highlight-white);
    font-size: var(--ep-font-size-m);
    font-weight: var(--ep-font-weight-bold);
    line-height: 1.2;
  }
}

.row-threshold strong {
  font-size: var(--ep-font-size-xl);
}

.row-amount {
  &.available strong {
    color: var(--ep-color-text-warning);
  }

  &.claimed strong {
    color: var(--ep-color-text-success);
  }
}

.claim {
  min-height: 22px;
  padding: 0 3px;
  border: 0;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-active-primary);
  color: var(--ep-color-text-inverse);
  font-size: var(--ep-font-size-s);
  cursor: pointer;

  &:disabled {
    background: var(--ep-color-background-fill-active-disabled);
    color: var(--ep-color-text-highlight-white-weak);
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
  }
}
</style>
