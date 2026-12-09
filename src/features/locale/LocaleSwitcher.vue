<script setup lang="ts" generic="T extends string">
import { useI18n } from 'vue-i18n'

/**
 * 语言切换面板：单选列表，显示每种语言的自称（如 English、简体中文）。
 * 位于应用外壳（.page 之外），使用 --app-shell-* 变量。
 * 只发出 update:modelValue，由上层加载文案并切换语言。
 */
defineProps<{
  locales: ReadonlyArray<{ name: T; label: string }>
}>()

const selected = defineModel<T>({ required: true })

const { t } = useI18n()
</script>

<template>
  <fieldset class="locale-switcher">
    <legend class="title">{{ t('shell.language') }}</legend>

    <label
      v-for="locale in locales"
      :key="locale.name"
      class="option"
      :class="{ 'is-selected': selected === locale.name }"
    >
      <input v-model="selected" class="radio" type="radio" name="locale" :value="locale.name" />
      <span class="label" :lang="locale.name">{{ locale.label }}</span>
    </label>
  </fieldset>
</template>

<style scoped>
.locale-switcher {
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

.label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
