<script setup lang="ts">
import avatarBase from '@/assets/profile/avatar-base.png'
import avatarOverlay from '@/assets/profile/avatar-overlay.png'
import medal from '@/assets/profile/account-medal.svg'
import labelArt from '@/assets/profile/vip-purple-label.svg'
import type {
  ProfileAccountCardEmits,
  ProfileAccountCardProps,
} from '@/widgets/profile/account-card/types'

defineProps<ProfileAccountCardProps>()
const emit = defineEmits<ProfileAccountCardEmits>()
</script>

<template>
  <header class="account-card">
    <div class="texture" aria-hidden="true" />
    <template v-if="account">
      <div class="identity">
        <div class="avatar">
          <img v-if="account.avatar" :src="account.avatar" alt="" />
          <template v-else>
            <img :src="avatarBase" alt="" />
            <img :src="avatarOverlay" alt="" />
          </template>
        </div>
        <div class="identity-data">
          <div class="name-line">
            <h1>{{ account.name }}</h1>
            <span class="level">
              <img class="level-label" :src="labelArt" alt="" />
              <img class="level-medal" :src="medal" alt="" />
              <span>{{ account.level }}</span>
            </span>
          </div>
          <div class="id-line">
            <span>{{ account.id }}</span>
            <button type="button" class="copy" :aria-label="copyLabel" @click="emit('copy')">
              <span class="copy-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
        <button type="button" class="details" :aria-label="detailsLabel" @click="emit('details')">
          <span class="chevron" aria-hidden="true" />
        </button>
      </div>

      <div class="balance-row">
        <div class="balance-cell">
          <span class="caption">{{ balanceLabel }}</span>
          <div class="balance-value">
            <strong
              ><span class="currency">{{ account.currency }}</span> {{ account.balance }}</strong
            >
            <button
              type="button"
              class="refresh"
              :aria-label="refreshLabel"
              @click="emit('refresh')"
            >
              <span class="refresh-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div class="balance-cell">
          <span class="caption">{{ bonusLabel }}</span>
          <strong>{{ account.bonus }}</strong>
        </div>
      </div>

      <div class="actions">
        <button v-for="index in 2" :key="index" type="button" @click="emit('deposit')">
          <span class="deposit-icon" aria-hidden="true" />
          <span>{{ depositLabel }}</span>
        </button>
      </div>
    </template>
    <div v-else class="guest">
      <h1>{{ title }}</h1>
      <div class="actions">
        <button type="button" @click="emit('login')">
          <span>{{ loginLabel }}</span>
        </button>
        <button type="button" @click="emit('register')">
          <span>{{ registerLabel }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped lang="less">
.account-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 31px 12px 19px;
  border-radius: 0 0 var(--ep-border-radius-surface-small) var(--ep-border-radius-surface-small);
  background: var(--ep-color-background-fill-top-nav-secondary);
}

.texture {
  position: absolute;
  z-index: -1;
  top: 60px;
  left: 50%;
  width: 120px;
  height: 390px;
  background: url('@/assets/profile/header-texture.png') -187.86px center / 390px 390px no-repeat;
  mask: url('@/assets/profile/header-mask.svg') center / contain no-repeat;
  opacity: 0.34;
  transform: translate(-50%, -50%) rotate(90deg);

  &::after {
    position: absolute;
    inset: 0;
    background: var(--ep-color-icon-highlight);
    content: '';
    mix-blend-mode: color;
  }
}

button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: -2px;
  }
}

.identity {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 52px;
}

.avatar {
  position: relative;
  flex: none;
  overflow: hidden;
  width: 52px;
  height: 52px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-background-fill-surface-raised-l2);

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.identity-data {
  min-width: 0;
}

.name-line,
.id-line {
  display: flex;
  align-items: center;
}

.name-line {
  gap: 12px;

  h1 {
    overflow: hidden;
    font-size: var(--ep-font-size-m);
    font-weight: var(--ep-font-weight-medium);
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.id-line {
  gap: 8px;
  margin-top: 3px;
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
}

.level {
  position: relative;
  display: grid;
  flex: none;
  align-items: center;
  width: 60px;
  height: 24px;

  img {
    position: absolute;
  }

  span {
    position: relative;
    margin-left: 21px;
    color: var(--ep-color-text-highlight-white);
    font-family: 'Saira', var(--ep-font-family);
    font-size: var(--ep-font-size-xs);
    font-style: italic;
    text-align: center;
  }
}

.level-medal {
  left: 0;
  top: 0;
  width: 26px;
  height: 24px;
}

.level-label {
  left: 15.34px;
  top: 5.79px;
  width: 43.975px;
  height: 12.434px;
}

.copy,
.refresh {
  width: 22px;
  min-height: 18px;
  border-radius: var(--ep-border-radius-xs);
}

.copy-icon,
.chevron {
  width: 14px;
  height: 14px;
}

.copy-icon {
  background: var(--ep-color-icon-brand-primary);
  mask: url('@/assets/profile/copy.svg') center / contain no-repeat;
}

.details {
  flex: none;
  width: 24px;
  height: 42px;
  margin-left: auto;
}

.chevron {
  background: var(--ep-color-icon-default);
  mask: url('@/assets/profile/chevron.svg') center / contain no-repeat;
}

.balance-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  overflow: hidden;
  min-height: 55px;
  margin-top: 9.5px;
  border-bottom: 1px solid var(--ep-color-border-default);
}

.balance-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  background: url('@/assets/profile/balance-glow.svg') center calc(50% + 48.25px) / 190.275px
    102.4px no-repeat;

  strong,
  .currency {
    font-size: var(--ep-font-size-l);
    font-weight: var(--ep-font-weight-bold);
  }
}

.caption {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-xs);
}

.balance-value {
  display: flex;
  align-items: center;
  gap: 3px;
}

.currency {
  color: var(--ep-color-text-warning);
}

.refresh-icon {
  width: 16px;
  height: 16px;
  background: var(--ep-color-icon-default);
  mask: url('@/assets/profile/refresh.svg') center / contain no-repeat;
}

.actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
  margin-top: 17.5px;

  button {
    gap: 9px;
    min-height: 40px;
    padding: 4px;
    border-radius: var(--ep-border-radius-m);
    background: var(--ep-color-background-fill-surface-raised-l2);
    box-shadow: inset 0 -26px 20px -24px var(--ep-color-background-fill-glow-secondary-opacity-40);

    span {
      font-size: var(--ep-font-size-l);
      font-weight: var(--ep-font-weight-medium);
    }
  }
}

.deposit-icon {
  flex: none;
  width: 22.372px;
  height: 22.5px;
  background: var(--ep-color-icon-brand-primary);
  mask: url('@/assets/profile/deposit.svg') center / contain no-repeat;
}

.guest h1 {
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-medium);
}
</style>
