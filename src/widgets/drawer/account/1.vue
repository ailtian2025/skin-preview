<script setup lang="ts">
import wallet from './assets/wallet.webp'
import badgeBackground from './assets/bonus-badge.svg'
import type { DrawerAccountEmits, DrawerAccountProps } from './types'

/**
 * 抽屉账户栏 · 样式 1（Figma：侧边栏「登录栏」/ 已登录的余额栏）。
 * 未登录时是并排的登录、注册按钮（注册可带奖励角标）；已登录时左边是钱包图标和余额，右边是充值按钮。
 */
defineProps<DrawerAccountProps>()
const emit = defineEmits<DrawerAccountEmits>()
</script>

<template>
  <section class="drawer-account">
    <div v-if="balance !== undefined" class="account">
      <button type="button" class="summary" @click="emit('deposit')">
        <span class="wallet">
          <img class="wallet-image" :src="wallet" alt="" />
        </span>
        <span class="balance">
          <span class="balance-value">{{ balance }}</span>
          <span class="balance-label">{{ balanceLabel }}</span>
        </span>
      </button>
      <button type="button" class="button deposit" @click="emit('deposit')">
        {{ depositLabel }}
      </button>
    </div>
    <div v-else class="auth">
      <button type="button" class="button login" @click="emit('login')">{{ loginLabel }}</button>
      <button type="button" class="button register" @click="emit('register')">
        {{ registerLabel }}
        <span v-if="registerBadge" class="badge">
          <img class="badge-background" :src="badgeBackground" alt="" />
          <span v-if="registerBadge.prefix" class="badge-prefix">{{ registerBadge.prefix }}</span>
          <span class="badge-text">{{ registerBadge.text }}</span>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.drawer-account {
  padding: 0 15px;
}

button {
  margin: 0;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

.button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: var(--ep-border-radius-m);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;
}

/* 未登录：登录 / 注册等分一行；上方留出角标的高度 */
.auth {
  display: flex;
  gap: 4px;
  padding-top: 8px;

  .button {
    flex: 1 1 0;
    height: 42px;
  }
}

.login {
  border-color: var(--ep-color-btn-level-2-border);
  background: var(--ep-color-btn-level-2-bg);
  color: var(--ep-color-btn-level-2-text);
}

.register,
.deposit {
  border-color: var(--ep-color-btn-level-3-border);
  background: var(--ep-color-btn-level-3-bg);
  color: var(--ep-color-btn-level-3-text);
}

/* 奖励角标：压在注册按钮右上角、高出按钮 8，底图为固定配色的异形标签 */
.badge {
  position: absolute;
  top: -9px;
  right: 3px;
  display: flex;
  align-items: baseline;
  gap: 4px;
  min-width: 46px;
  height: 13px;
  padding: 1px 4px 0;
  font-style: italic;
  line-height: 12px;
  pointer-events: none;
}

.badge-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.badge-prefix,
.badge-text {
  position: relative;
  background: linear-gradient(
    183deg,
    var(--ep-color-text-highlight) 46%,
    var(--ep-color-text-warning) 81%
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.badge-prefix {
  font-size: 8px;
  font-weight: var(--ep-font-weight-medium);
}

.badge-text {
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-black);
}

/* 已登录：钱包和余额在左，充值按钮在右 */
.account {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.summary {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  text-align: left;
}

.wallet {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.wallet-image {
  width: 36px;
  height: 36px;
}

.balance {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.5;
}

.balance-value,
.balance-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.balance-value {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
}

.balance-label {
  color: var(--ep-color-text-weak);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
}

.deposit {
  flex: none;
  width: 110px;
  height: 40px;
}
</style>
