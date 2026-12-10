<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/**
 * 登录状态开关：预览部件在已登录 / 未登录下的不同视图（如顶部导航栏的登录注册与余额充值）。
 * 位于应用外壳（.page 之外），使用 --app-shell-* 变量。
 */
const loggedIn = defineModel<boolean>({ required: true })

const { t } = useI18n()
</script>

<template>
  <div class="session-switcher">
    <span id="session-switcher-title" class="title">{{ t('shell.session') }}</span>
    <label class="option">
      <span class="label">{{ loggedIn ? t('shell.loggedIn') : t('shell.loggedOut') }}</span>
      <input
        v-model="loggedIn"
        class="switch"
        type="checkbox"
        role="switch"
        aria-labelledby="session-switcher-title"
      />
    </label>
  </div>
</template>

<style scoped>
.session-switcher {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--app-shell-border);
  border-radius: 12px;
  background: var(--app-shell-surface);
  color: var(--app-shell-text);
}

.title {
  margin-bottom: 4px;
  font-size: 12px;
  color: var(--app-shell-text-weak);
}

.option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid var(--app-shell-border);
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.option:hover {
  border-color: var(--app-shell-text-weak);
}

.label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 开关：轨道 + 圆点，选中时轨道变深、圆点移到右侧 */
.switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  margin: 0;
  border-radius: 10px;
  background: var(--app-shell-border);
  cursor: pointer;
  appearance: none;
  transition: background-color 0.2s;
}

.switch::before {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--app-shell-surface);
  box-shadow: 0 1px 2px var(--app-shell-border);
  content: '';
  transition: transform 0.2s;
}

.switch:checked {
  background: var(--app-shell-text);
}

.switch:checked::before {
  transform: translateX(16px);
}

.switch:focus-visible {
  outline: 2px solid var(--app-shell-text-weak);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .switch,
  .switch::before {
    transition: none;
  }
}
</style>
