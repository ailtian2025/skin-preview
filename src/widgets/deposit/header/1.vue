<script setup lang="ts">
import latestBadge from '@/assets/deposit/latest.svg'
import type { HeaderEmits, HeaderProps } from '@/widgets/deposit/header/types'

defineProps<HeaderProps>()
const emit = defineEmits<HeaderEmits>()
</script>

<template>
  <header class="deposit-header">
    <div class="heading">
      <h1>{{ title }}</h1>
      <button type="button" class="history" :aria-label="historyLabel" @click="emit('history')">
        <span class="history-icon" aria-hidden="true" />
      </button>
      <button type="button" class="close" :aria-label="closeLabel" @click="emit('close')">
        <span class="close-icon" aria-hidden="true" />
      </button>
    </div>

    <p class="support-message">
      <span class="support-intro">{{ supportIntro }}</span>
      {{ supportLead }}
      <button type="button" class="support" @click="emit('support')">
        <span class="support-icon" aria-hidden="true" />
        <span class="support-label">{{ supportLabel }}</span></button
      >{{ supportThanks }}
    </p>

    <div class="modes" role="group" :aria-label="title">
      <button
        type="button"
        :aria-pressed="mode === 'online'"
        @click="emit('select-mode', 'online')"
      >
        {{ onlineLabel }}
        <span class="latest">
          <img :src="latestBadge" alt="" />
          <span>{{ latestLabel }}</span>
        </span>
      </button>
      <button
        type="button"
        :aria-pressed="mode === 'offline'"
        @click="emit('select-mode', 'offline')"
      >
        {{ offlineLabel }}
      </button>
    </div>
  </header>
</template>

<style scoped lang="less">
.deposit-header {
  padding-bottom: 16.5px;
  border-radius: 0 0 var(--ep-border-radius-surface-default) var(--ep-border-radius-surface-default);
  background: var(--ep-color-background-fill-top-nav-secondary);
  box-shadow: 0 4px 28.4px var(--ep-neutral-black-black-10);
}

button {
  padding: 0;
  border: 0;
  background: none;
  line-height: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: -2px;
  }
}

.heading {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 50px;
  padding-left: 13px;

  h1 {
    font-size: var(--ep-font-size-xl);
    font-weight: var(--ep-font-weight-medium);
  }
}

.history,
.close {
  display: grid;
  flex: none;
  place-items: center;
}

.history {
  width: 24px;
  height: 24px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-icon-brand-primary);

  &:focus-visible {
    outline-color: var(--ep-color-icon-inverse);
  }
}

.history-icon {
  width: 16px;
  height: 16px;
  background: var(--ep-color-icon-inverse);
  mask: url('@/assets/deposit/history.svg') center / contain no-repeat;
}

.close {
  width: 50px;
  height: 50px;
  margin-left: auto;
}

.close-icon,
.support-icon {
  width: 18px;
  height: 18px;
}

.close-icon {
  background: var(--ep-color-icon-default);
  mask: url('@/assets/deposit/close.svg') center / contain no-repeat;
}

.support-message {
  margin: 10px 13px 0;
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

.support-intro {
  display: block;
  margin-bottom: 2px;
}

.support {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  vertical-align: top;
}

.support-icon {
  background: var(--ep-color-icon-highlight);
  mask: url('@/assets/deposit/support.svg') center / contain no-repeat;
}

.support-label {
  color: var(--ep-color-text-highlight);
  font-weight: var(--ep-font-weight-bold);
}

.modes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin: 17.5px 18px 0 12px;
  padding: 3px;
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-body-default);

  button {
    position: relative;
    min-height: 30px;
    border-radius: var(--ep-border-radius-m);
    color: var(--ep-color-text-weaker);
    font-size: var(--ep-font-size-m);

    &[aria-pressed='true'] {
      background: var(--ep-color-background-fill-surface-raised-l2);
      color: var(--ep-color-text-default);
      font-weight: var(--ep-font-weight-bold);
    }
  }
}

.latest {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  place-items: center;
  height: 12px;
  width: 35.4558px;
  color: var(--ep-color-text-highlight-white);
  font-size: calc(var(--ep-font-size-xs) * 0.8);
  line-height: 1;

  img,
  span {
    grid-area: 1 / 1;
  }

  img {
    width: 35.4558px;
    height: 12px;
  }

  span {
    font-family: 'Saira', var(--ep-font-family);
    font-style: italic;
    font-weight: var(--ep-font-weight-bold);
  }
}
</style>
