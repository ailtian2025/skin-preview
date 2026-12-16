<script setup lang="ts">
import type { ProfileMenuEmits, ProfileMenuProps } from '@/widgets/profile/menu-list/types'

defineProps<ProfileMenuProps>()
const emit = defineEmits<ProfileMenuEmits>()
const iconMask = (icon: string) => `url("${icon}")`
</script>

<template>
  <ul class="menu-list" :class="{ centered }" :aria-label="title">
    <li v-for="entry in entries" :key="entry.key">
      <button type="button" class="row" @click="emit('select', entry.key)">
        <span
          class="icon"
          :class="{ accent: entry.accent }"
          :style="{ maskImage: iconMask(entry.icon) }"
          aria-hidden="true"
        />
        <span class="label">{{ entry.label }}</span>
        <span v-if="entry.badge" class="badge">{{ entry.badge }}</span>
        <span v-if="entry.value" class="value">
          <img v-if="entry.valueIcon" :src="entry.valueIcon" alt="" />
          {{ entry.value }}
        </span>
        <span v-if="!centered" class="chevron" aria-hidden="true" />
      </button>
    </li>
  </ul>
</template>

<style scoped lang="less">
.menu-list {
  overflow: hidden;
  padding: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-raised-l1);
  list-style: none;
}

.row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-height: 48px;
  padding: 8px 11.5px 8px 10.5px;
  border: 0;
  background: none;
  font-size: var(--ep-font-size-s);
  text-align: start;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: -2px;
  }
}

.label {
  flex: 1;
  font-weight: var(--ep-font-weight-medium);
}

.icon,
.chevron {
  flex: none;
  background: var(--ep-color-icon-default);
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: contain;
}

.icon {
  width: 24px;
  height: 24px;

  &.accent {
    background: var(--ep-color-icon-brand-primary);
  }
}

.chevron {
  width: 14px;
  height: 14px;
  mask-image: url('@/assets/profile/chevron.svg');
}

.badge {
  min-width: 32px;
  padding: 0 4px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-icon-tips);
  color: var(--ep-color-text-highlight-white);
  font-weight: var(--ep-font-weight-medium);
  text-align: center;
}

.value {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  img {
    width: 16px;
    height: 16px;
    mask: url('@/assets/profile/flag-mask.svg') center / contain no-repeat;
  }
}

.centered {
  background: none;

  .row {
    justify-content: center;
    color: var(--ep-color-text-weaker);
  }

  .label {
    flex: initial;
    font-weight: var(--ep-font-weight-regular);
  }
}
</style>
