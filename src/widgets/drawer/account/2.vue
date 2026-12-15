<script setup lang="ts">
import wallet from './assets/wallet.webp'
import badgeBackground from './assets/bonus-badge.svg'
import type { DrawerAccountEmits, DrawerAccountProps } from './types'

/**
 * 抽屉账户栏 · 样式 2（金辉绿 Figma：侧边栏「登录状态」/「侧边栏 - 登录后」的用户信息和充值按钮）。
 * 未登录时是并排的胶囊形登录、注册按钮（渐变底色，注册可带奖励角标）；
 * 已登录时第一行左边是头像、账号和 ID，右边是钱包图标和余额，下面是通栏的充值按钮。
 */
defineProps<DrawerAccountProps>()
const emit = defineEmits<DrawerAccountEmits>()
</script>

<template>
  <section class="drawer-account" :class="balance !== undefined ? 'is-signed-in' : 'is-guest'">
    <template v-if="balance !== undefined">
      <div class="summary">
        <div class="user">
          <span class="avatar">
            <img v-if="avatar" class="avatar-image" :src="avatar" alt="" />
          </span>
          <span class="user-text">
            <span v-if="account" class="account">{{ account }}</span>
            <span v-if="userId" class="user-id">{{ userId }}</span>
          </span>
        </div>
        <div class="balance">
          <img class="wallet" :src="wallet" alt="" />
          <span class="balance-text">
            <span class="balance-value">{{ balance }}</span>
            <span class="balance-label">{{ balanceLabel }}</span>
          </span>
        </div>
      </div>
      <button type="button" class="deposit" @click="emit('deposit')">{{ depositLabel }}</button>
    </template>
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
  padding: 0 12px;

  /* 上下留白按设计稿：未登录时按钮距顶部 16、距下一个模块 27；已登录时用户信息距顶部 15、充值按钮距下一个模块 18 */
  &.is-guest {
    padding-top: 16px;
    padding-bottom: 17px;
  }

  &.is-signed-in {
    padding-top: 15px;
    padding-bottom: 8px;
  }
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

/* ===== 未登录：胶囊形登录 / 注册 ===== */
.auth {
  display: flex;
  gap: 8px;
}

.button {
  position: relative;
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 42px;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: var(--ep-border-radius-infinity);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;
}

.login {
  border-color: var(--ep-color-btn-level-2-border);
  background: var(--ep-dynamic-primary);
  color: var(--ep-color-btn-level-2-text);
}

.register {
  border-color: var(--ep-color-btn-level-3-border);
  background: var(--ep-dynamic-tertiary);
  color: var(--ep-color-btn-level-3-text);
}

/* 奖励角标：高出注册按钮 8、距按钮右边约 21，底图为固定配色的异形标签 */
.badge {
  position: absolute;
  top: -9px;
  right: 20.75px;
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

/* ===== 已登录：用户信息 + 余额，下面是充值按钮 ===== */
.summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.user,
.balance {
  display: flex;
  align-items: center;
  min-width: 0;
}

.user {
  gap: 14px;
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

.user-text,
.balance-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.5;
}

.account,
.user-id,
.balance-value,
.balance-label {
  overflow: hidden;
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

.balance {
  flex: none;
  gap: 6px;
  padding: 2px 0;
}

.wallet {
  flex: none;
  width: 38px;
  height: 38px;
}

.balance-value {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
}

.balance-label {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-xs);
  font-weight: var(--ep-font-weight-regular);
}

/* 通栏充值按钮：渐变底色 + 描边，内侧一圈主色光晕 */
.deposit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 42px;
  margin-top: 23px;
  padding: 4px 10px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-dynamic-secondary);
  box-shadow: inset 0 0 11.6px var(--ep-color-background-fill-tips);
  color: var(--ep-color-text-success);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;
}
</style>
