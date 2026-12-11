<script setup lang="ts">
import wallet from './assets/wallet.webp'
import type { AccountInfoEmits, AccountInfoProps } from './types'

/**
 * 账户信息 · 样式 1（金辉绿设计稿「user info」+「balance」，390 × 53）。
 * 已登录：左侧头像、账号、ID，右侧余额和钱包图标；未登录：右侧登录、注册按钮（设计稿「登录状态」）。
 * 只负责显示：所有点击都通过事件交给上层。
 */
defineProps<AccountInfoProps>()

const emit = defineEmits<AccountInfoEmits>()
</script>

<template>
  <section class="account-info">
    <template v-if="account !== undefined">
      <button type="button" class="user" @click="emit('profile')">
        <span class="avatar">
          <img v-if="avatar" class="avatar-image" :src="avatar" alt="" />
        </span>
        <span class="user-text">
          <span class="account">{{ account }}</span>
          <span v-if="userId" class="user-id">{{ userId }}</span>
        </span>
      </button>

      <button type="button" class="balance" :title="depositLabel" @click="emit('deposit')">
        <span class="balance-text">
          <span class="balance-amount">{{ balance }}</span>
          <span class="balance-label">{{ balanceLabel }}</span>
        </span>
        <img class="wallet" :src="wallet" :alt="depositLabel" />
      </button>
    </template>

    <div v-else class="auth">
      <button type="button" class="auth-button login" @click="emit('login')">
        {{ loginLabel }}
      </button>
      <button type="button" class="auth-button register" @click="emit('register')">
        {{ registerLabel }}
      </button>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.account-info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-height: 42px;
  margin: 11px 12px 0;
}

button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* ===== 已登录：头像 + 账号 + ID ===== */
.user {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.avatar {
  flex: none;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-background-fill-surface-raised-l2);
}

.avatar-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.account,
.user-id,
.balance-amount,
.balance-label {
  overflow: hidden;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.account {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
}

.user-id {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-regular);
}

/* ===== 已登录：余额 + 钱包 ===== */
.balance {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
}

.balance-text {
  display: flex;
  flex-direction: column;
  min-width: 90px;
}

.balance-amount {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
}

.balance-label {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
}

.wallet {
  flex: none;
  width: 38px;
  height: 38px;
}

/* ===== 未登录：登录 / 注册 ===== */
.auth {
  display: flex;
  align-self: center;
  gap: 8px;
  min-width: 190px;
  margin-left: auto;
  padding: 0 2px;
}

.auth-button {
  flex: 1 1 0;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: var(--ep-border-radius-infinity);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.login {
  border-color: var(--ep-color-btn-level-2-border);
  background: var(--ep-color-btn-level-2-bg);
  color: var(--ep-color-btn-level-2-text);
}

.register {
  border-color: var(--ep-color-btn-level-3-border);
  background: var(--ep-color-btn-level-3-bg);
  color: var(--ep-color-btn-level-3-text);
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
