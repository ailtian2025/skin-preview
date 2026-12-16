<script setup lang="ts">
import { useId } from 'vue'
import type { ChannelTabsEmits, ChannelTabsProps } from '@/widgets/deposit/channel-tabs/types'

defineProps<ChannelTabsProps>()
const emit = defineEmits<ChannelTabsEmits>()
const headingId = useId()
</script>

<template>
  <section class="channels" :aria-labelledby="headingId">
    <h2 :id="headingId">{{ title }}</h2>
    <div class="channel-list">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        :aria-pressed="tab.key === active"
        @click="emit('select', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>
  </section>
</template>

<style scoped lang="less">
.channels h2 {
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
}

.channels {
  margin-left: 1px;
}

.channel-list {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 20.5px;

  button {
    min-width: 66px;
    height: 30px;
    border: 1px solid var(--ep-color-border-default);
    border-radius: var(--ep-border-radius-m);
    color: var(--ep-color-text-weaker);
    font-size: var(--ep-font-size-s);

    &[aria-pressed='true'] {
      background: var(--ep-color-background-fill-surface-raised-l1);
      color: var(--ep-color-text-selected);
      font-weight: var(--ep-font-weight-bold);
    }
  }
}

button {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-icon-brand-primary);
  outline-offset: 2px;
}
</style>
