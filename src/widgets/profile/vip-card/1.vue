<script setup lang="ts">
import { computed } from 'vue'
import goldBackground from '@/assets/profile/vip-gold-background.svg'
import goldCurrent from '@/assets/profile/vip-gold-current.svg'
import goldCurrentLabel from '@/assets/profile/vip-gold-current-label.svg'
import goldNext from '@/assets/profile/vip-gold-next.svg'
import goldNextLabel from '@/assets/profile/vip-gold-next-label.svg'
import goldDetails from '@/assets/profile/vip-gold-details.svg'
import blueBackground from '@/assets/profile/vip-blue-background.svg'
import blueCurrent from '@/assets/profile/vip-blue-current.svg'
import blueCurrentLabel from '@/assets/profile/vip-blue-current-label.svg'
import blueNext from '@/assets/profile/vip-blue-next.svg'
import blueNextLabel from '@/assets/profile/vip-blue-next-label.svg'
import blueDetails from '@/assets/profile/vip-blue-details.svg'
import progressGlow from '@/assets/profile/vip-progress-glow.svg'
import type { ProfileVipCardEmits, ProfileVipCardProps } from '@/widgets/profile/vip-card/types'

const props = defineProps<ProfileVipCardProps>()
const emit = defineEmits<ProfileVipCardEmits>()

const assets = {
  gold: {
    background: goldBackground,
    current: goldCurrent,
    currentLabel: goldCurrentLabel,
    next: goldNext,
    nextLabel: goldNextLabel,
    details: goldDetails,
  },
  blue: {
    background: blueBackground,
    current: blueCurrent,
    currentLabel: blueCurrentLabel,
    next: blueNext,
    nextLabel: blueNextLabel,
    details: blueDetails,
  },
}
const art = computed(() => assets[props.state === 'max-level' ? 'blue' : 'gold'])
</script>

<template>
  <section class="vip-card" :aria-label="detailsLabel">
    <img class="card-art" :src="art.background" alt="" />
    <button type="button" class="details" @click="emit('details')">
      <img :src="art.details" alt="" />
      <span>{{ detailsLabel }}</span>
      <span class="arrow" aria-hidden="true" />
    </button>

    <div class="current-row">
      <span class="level current">
        <img class="plate" :src="art.currentLabel" alt="" />
        <img class="medal" :src="art.current" alt="" />
        <span>{{ currentLevel }}</span>
      </span>
      <span class="current-caption">{{ currentLabel }}</span>
    </div>

    <div class="progress-row">
      <div
        class="progress"
        role="progressbar"
        :aria-label="criteriaLabel"
        :aria-valuenow="progress"
        :style="{ '--progress': `${progress}%` }"
      >
        <span class="fill" />
        <img class="glow" :src="progressGlow" alt="" />
      </div>
      <span class="level next">
        <img class="plate" :src="art.nextLabel" alt="" />
        <img class="medal" :src="art.next" alt="" />
        <span>{{ nextLevel }}</span>
      </span>
    </div>

    <div class="criteria">
      <h2>{{ criteriaLabel }}</h2>
      <ul>
        <li v-for="item in criteria" :key="item.label">
          <span>{{ item.label }}</span>
          <span class="criterion-amount">{{ item.amount }}</span>
          <span class="progress-text">{{ item.progress }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="less">
.vip-card {
  position: relative;
  isolation: isolate;
  min-height: 189px;
  padding: 27px 10px 12px 16px;
  color: var(--ep-color-text-highlight-white);
}

.card-art {
  position: absolute;
  z-index: -1;
  top: 9px;
  left: 0;
  width: 366.518px;
  height: 180.869px;
  pointer-events: none;
}

.details {
  position: absolute;
  top: 0.5px;
  right: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  width: 114px;
  min-height: 46px;
  padding: 5px 7px;
  border: 0;
  border-radius: var(--ep-border-radius-infinity);
  background: none;
  color: inherit;
  font-size: var(--ep-font-size-s);
  cursor: pointer;

  img {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 114px;
    height: 46px;
  }

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-highlight-white);
    outline-offset: -2px;
  }
}

.arrow {
  flex: none;
  width: 17.5px;
  height: 17.5px;
  background: var(--ep-color-icon-highlight-white);
  mask: url('@/assets/profile/vip-arrow.svg') center / contain no-repeat;
}

.current-row,
.progress-row {
  display: flex;
  align-items: center;
}

.current-row {
  gap: 10px;
  padding-right: 114px;
}

.current-caption {
  color: var(--ep-color-text-highlight-white-weaker);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  transform: translateY(4.5px);
}

.level {
  position: relative;
  display: grid;
  flex: none;
  align-items: center;
  font-family: 'Saira', var(--ep-font-family);
  font-size: var(--ep-font-size-xs);
  font-style: italic;
  text-align: center;

  img {
    position: absolute;
  }

  span {
    position: relative;
  }
}

.current {
  width: 94px;
  height: 38px;
  margin-left: -4px;

  .plate {
    top: 9.16px;
    left: 24.3px;
    width: 69.627px;
    height: 19.687px;
  }

  .medal {
    top: 0;
    left: 0;
    width: 40px;
    height: 38px;
  }

  span {
    margin-left: 27px;
  }
}

.next {
  width: 60px;
  height: 24px;

  .plate {
    top: 5.79px;
    left: 15.34px;
    width: 43.975px;
    height: 12.434px;
  }

  .medal {
    top: 0;
    left: 0;
    width: 26px;
    height: 24px;
  }

  span {
    margin-left: 18px;
  }
}

.progress-row {
  gap: 5px;
  margin-top: 15px;
}

.progress {
  position: relative;
  flex: 1;
  height: 4px;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-neutral-white-white-20);
}

.fill {
  display: block;
  width: var(--progress);
  height: 100%;
  border-radius: inherit;
  background: var(--ep-color-text-success);
}

.glow {
  position: absolute;
  top: 50%;
  left: var(--progress);
  width: 43.8px;
  height: 43.8px;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.criteria {
  margin-top: 15.5px;
  color: var(--ep-color-text-highlight-white-weaker);
  font-size: var(--ep-font-size-s);

  h2 {
    font-size: var(--ep-font-size-m);
    font-weight: var(--ep-font-weight-bold);
  }

  ul {
    padding-left: 14px;
  }

  li > span + span {
    margin-left: 8px;
  }

  li::marker {
    font-size: calc(var(--ep-font-size-xs) * 0.6);
  }
}

.criterion-amount {
  color: var(--ep-color-text-warning);
}

.progress-text {
  color: var(--ep-color-text-highlight-white);
  white-space: nowrap;
}
</style>
