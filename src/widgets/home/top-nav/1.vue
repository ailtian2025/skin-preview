<script setup lang="ts">
import IconMenu from '@/components/icons/IconMenu.vue'
import IconGlobe from '@/components/icons/IconGlobe.vue'
import IconPiggyBank from '@/components/icons/IconPiggyBank.vue'
import wallet from './assets/wallet.webp'
import badgeBackground from './assets/bonus-badge.svg'
import type { TopNavEmits, TopNavProps } from './types'

/**
 * 顶部导航栏 · 样式 1（Figma：首页顶部导航，390 × 50）。
 * 左侧菜单按钮 + 品牌 logo；右侧未登录时显示登录、注册（可带奖励角标），已登录时显示余额和充值按钮；最右是语言按钮。
 * 只负责显示：所有点击都通过事件交给上层。
 */
defineProps<TopNavProps>()

const emit = defineEmits<TopNavEmits>()
</script>

<template>
  <nav class="top-nav">
    <div class="start">
      <button type="button" class="menu" :aria-label="menuLabel" @click="emit('menu')">
        <IconMenu class="menu-icon" />
      </button>
      <div class="brand">
        <span class="brand-mark">
          <img class="brand-mark-image" :src="brandMark" alt="" />
        </span>
        <span class="brand-text">
          <span class="brand-name">{{ brandName }}</span>
          <span v-if="brandTagline" class="brand-tagline">{{ brandTagline }}</span>
        </span>
      </div>
    </div>

    <div class="end">
      <div v-if="balance !== undefined" class="account">
        <img class="wallet" :src="wallet" alt="" />
        <span class="balance">{{ balance }}</span>
        <button
          type="button"
          class="deposit"
          :aria-label="depositLabel"
          :title="depositLabel"
          @click="emit('deposit')"
        >
          <IconPiggyBank class="deposit-icon" />
        </button>
      </div>
      <div v-else class="auth">
        <button type="button" class="auth-button login" @click="emit('login')">
          {{ loginLabel }}
        </button>
        <button type="button" class="auth-button register" @click="emit('register')">
          {{ registerLabel }}
          <span v-if="registerBadge" class="badge">
            <img class="badge-background" :src="badgeBackground" alt="" />
            <span v-if="registerBadge.prefix" class="badge-prefix">{{ registerBadge.prefix }}</span>
            <span class="badge-text">{{ registerBadge.text }}</span>
          </span>
        </button>
      </div>

      <button
        type="button"
        class="language"
        :aria-label="languageLabel"
        :title="languageLabel"
        @click="emit('language')"
      >
        <IconGlobe class="language-icon" />
      </button>
    </div>
  </nav>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 50px;
  padding: 0 10px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  -webkit-tap-highlight-color: transparent;
}

.start,
.end {
  display: flex;
  flex: none;
  align-items: center;
}

.start {
  gap: 2px;
  min-width: 0;
}

.end {
  gap: 10px;
}

button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

/* 菜单：深色底 + 自上而下渐隐的描边 */
.menu {
  display: flex;
  flex: none;
  width: 34px;
  height: 34px;
  border: 1px solid transparent;
  border-radius: var(--ep-border-radius-m);
  background:
    linear-gradient(
        var(--ep-color-background-fill-body-default),
        var(--ep-color-background-fill-body-default)
      )
      padding-box,
    linear-gradient(180deg, var(--ep-color-border-brand-light), transparent 81%) border-box;
  color: var(--ep-color-icon-brand-primary);
}

.menu-icon {
  margin: -1px;
  font-size: 34px;
}

/* 品牌 logo：图形 + 两行字标 */
.brand {
  display: flex;
  align-items: center;
  width: 109.2px;
  overflow: hidden;
}

.brand-mark {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
}

.brand-mark-image {
  width: 24px;
  height: 31.5px;
  transform: translateY(-0.75px);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  font-family: 'Kodchasan', var(--ep-font-family);
  font-weight: var(--ep-font-weight-bold);
  white-space: nowrap;
}

.brand-name {
  font-size: 15px;
  line-height: 15px;
  color: var(--ep-color-text-logo);
}

.brand-tagline {
  font-size: 9px;
  line-height: 12px;
  color: var(--ep-color-text-default);
}

/* 未登录：登录 / 注册 */
.auth {
  display: flex;
  align-items: center;
  gap: 4px;
}

.auth-button {
  position: relative;
  width: 80px;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: var(--ep-border-radius-m);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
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

/* 奖励角标：压在注册按钮右上角，底图为固定配色的异形标签 */
.badge {
  position: absolute;
  top: -6.5px;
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

/* 底图随文字长度拉伸 */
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
    var(--ep-color-badge-bonus-text-start) 46%,
    var(--ep-color-badge-bonus-text-end) 81%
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

/* 已登录：余额 + 充值 */
.account {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wallet {
  flex: none;
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.balance {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  white-space: nowrap;
}

.deposit {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 4px 8px;
  border: 1px solid var(--ep-color-border-highlight);
  border-radius: var(--ep-border-radius-m);
  color: var(--ep-color-icon-highlight);
}

.deposit-icon {
  font-size: 13.5px;
}

/* 语言 */
.language {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--ep-color-border-brand-light);
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-body-default);
  color: var(--ep-color-icon-default);
}

.language-icon {
  font-size: 18px;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
