<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/**
 * 主题切换面板：单选列表，显示主题名称和主色调色块。
 * 位于应用外壳（.page 之外），面板本身使用 --app-shell-* 变量；
 * 色块通过 data-theme 取对应主题的主色，颜色只在主题 CSS 中维护一份。
 */
defineProps<{
  themes: ReadonlyArray<{ name: string; label: string }>
}>()

const selected = defineModel<string>({ required: true })

const { t } = useI18n()
</script>

<template>
  <fieldset class="theme-switcher">
    <legend class="title">{{ t('shell.theme') }}</legend>

    <label
      v-for="theme in themes"
      :key="theme.name"
      class="option"
      :class="{ 'is-selected': selected === theme.name }"
    >
      <input v-model="selected" class="radio" type="radio" name="theme" :value="theme.name" />
      <span class="swatch" :data-theme="theme.name" aria-hidden="true"></span>
      <span class="label">{{ theme.label }}</span>
    </label>
  </fieldset>
</template>

<style scoped>
.theme-switcher {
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
  float: left;
  width: 100%;
  margin-bottom: 4px;
  padding: 0;
  font-size: 12px;
  color: var(--app-shell-text-weak);
}

.option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid var(--app-shell-border);
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.option:hover,
.option.is-selected {
  border-color: var(--app-shell-text-weak);
}

.option:has(.radio:focus-visible) {
  outline: 2px solid var(--app-shell-text-weak);
  outline-offset: 2px;
}

.radio {
  flex: none;
  margin: 0;
  accent-color: var(--app-shell-text);
}

/* 主色调：在色块上应用对应主题，读取该主题的主色 */
.swatch {
  flex: none;
  width: 20px;
  height: 20px;
  border: 1px solid var(--app-shell-border);
  border-radius: 50%;
  background: var(--ep-color-background-fill-active-primary);
}

.label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
