<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import flagBr from '@/assets/profile/flag-br.svg'
import supportIcon from '@/assets/profile/support.svg'
import reportsIcon from '@/assets/profile/reports.svg'
import inviteIcon from '@/assets/profile/invite.svg'
import securityIcon from '@/assets/profile/security.svg'
import languageIcon from '@/assets/profile/language.svg'
import signOutIcon from '@/assets/profile/sign-out.svg'
import { isI18nText, resolveWidget, stateOf, type WidgetInstance } from '@/widgets/registry'
import type { ProfileAccountCardProps } from '@/widgets/profile/account-card/types'
import type { ProfileMenuEntry } from '@/widgets/profile/menu-list/types'
import type { ProfileVipCardProps } from '@/widgets/profile/vip-card/types'

const props = defineProps<{
  header: readonly WidgetInstance[]
  modules: readonly WidgetInstance[]
  previews: readonly { target: string; item: WidgetInstance }[]
  account: ProfileAccountCardProps['account']
  vip: Pick<ProfileVipCardProps, 'progress' | 'currentLevel' | 'nextLevel' | 'criteria'>
  unread?: string
  locale: string
  dialog: {
    title: string
    description?: string
    languages?: readonly { name: string; label: string }[]
    activeLocale?: string
  } | null
  feedback: string
}>()

const emit = defineEmits<{
  login: []
  register: []
  deposit: []
  copy: []
  refresh: []
  account: []
  vip: []
  select: [key: string]
  'change-language': [name: string]
  dismiss: []
}>()

const { t } = useI18n()
const dialogRef = useTemplateRef<HTMLDialogElement>('profile-dialog')
watch(
  () => props.dialog,
  (panel) => {
    if (panel && !dialogRef.value?.open) dialogRef.value?.showModal()
    if (!panel && dialogRef.value?.open) dialogRef.value.close()
  },
  { flush: 'post' },
)

function translate(value: unknown): unknown {
  if (isI18nText(value)) return t(value.i18n)
  if (Array.isArray(value)) return value.map(translate)
  if (value === null || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
}

const menuIcons = {
  support: supportIcon,
  reports: reportsIcon,
  invite: inviteIcon,
  security: securityIcon,
  language: languageIcon,
  'sign-out': signOutIcon,
}
type MenuConfig = Omit<ProfileMenuEntry, 'icon' | 'key'> & { key: keyof typeof menuIcons }

function menuEntry(config: MenuConfig): ProfileMenuEntry {
  const entry = { ...config, icon: menuIcons[config.key] }
  switch (entry.key) {
    case 'support':
      return { ...entry, badge: props.unread }
    case 'language':
      return {
        ...entry,
        value: t('profile.languageName'),
        valueIcon: props.locale === 'pt-BR' ? flagBr : undefined,
      }
    default:
      return entry
  }
}

function bindings(item: WidgetInstance) {
  const configuration = translate(item.props ?? {}) as Record<string, unknown>
  switch (item.widget) {
    case 'profile/account-card':
      return {
        ...configuration,
        account: props.account,
        title: t('nav.profile'),
        loginLabel: t('home.header.login'),
        registerLabel: t('home.header.register'),
        balanceLabel: t('profile.account.balance'),
        bonusLabel: t('profile.account.bonus'),
        depositLabel: t('nav.deposit'),
        copyLabel: t('profile.account.copy'),
        refreshLabel: t('profile.account.refresh'),
        detailsLabel: t('profile.account.details'),
        onLogin: () => emit('login'),
        onRegister: () => emit('register'),
        onDeposit: () => emit('deposit'),
        onCopy: () => emit('copy'),
        onRefresh: () => emit('refresh'),
        onDetails: () => emit('account'),
      }
    case 'profile/vip-card':
      return {
        ...configuration,
        ...props.vip,
        state: stateOf(item),
        currentLabel: t('profile.vip.current'),
        criteriaLabel: t('profile.vip.criteria'),
        detailsLabel: t('profile.vip.details'),
        onDetails: () => emit('vip'),
      }
    case 'profile/menu-list':
      return {
        title: t('widgets.profile.menu-list.name'),
        ...configuration,
        entries: (configuration.entries as MenuConfig[] | undefined)?.map(menuEntry) ?? [],
        onSelect: (key: string) => emit('select', key),
      }
    default:
      return configuration
  }
}
</script>

<template>
  <div class="profile-page">
    <div v-if="header.length">
      <component
        :is="resolveWidget(item)"
        v-for="item in header"
        :key="item.id"
        v-bind="bindings(item)"
      />
    </div>

    <div v-if="modules.length" class="profile-modules">
      <div v-for="item in modules" :key="item.id" :data-module-id="item.id" class="profile-module">
        <component :is="resolveWidget(item)" v-bind="bindings(item)" />
      </div>
    </div>

    <div class="feedback" role="status">
      <span v-if="feedback">{{ feedback }}</span>
    </div>

    <dialog
      ref="profile-dialog"
      class="profile-dialog"
      aria-labelledby="profile-dialog-title"
      @cancel.prevent="emit('dismiss')"
    >
      <template v-if="props.dialog">
        <h2 id="profile-dialog-title">{{ props.dialog.title }}</h2>
        <p v-if="props.dialog.description">{{ props.dialog.description }}</p>
        <ul v-if="props.dialog.languages" class="language-list">
          <li v-for="language in props.dialog.languages" :key="language.name">
            <button
              type="button"
              :aria-pressed="language.name === props.dialog.activeLocale"
              @click="emit('change-language', language.name)"
            >
              {{ language.label }}
            </button>
          </li>
        </ul>
        <button type="button" class="dismiss" autofocus @click="emit('dismiss')">
          {{ t('profile.close') }}
        </button>
      </template>
    </dialog>

    <Teleport v-for="preview in previews" :key="preview.target" :to="preview.target" defer>
      <div
        class="profile-preview"
        :class="{ 'is-account': preview.item.widget === 'profile/account-card' }"
      >
        <component :is="resolveWidget(preview.item)" v-bind="bindings(preview.item)" />
      </div>
    </Teleport>
  </div>
</template>

<style scoped lang="less">
@font-face {
  font-family: 'Profile Prompt';
  src: url('@/assets/deposit/fonts/prompt-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Profile Prompt';
  src: url('@/assets/deposit/fonts/prompt-semibold.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}

@font-face {
  font-family: 'Profile Prompt';
  src: url('@/assets/deposit/fonts/prompt-bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

@font-face {
  font-family: 'Saira';
  src: url('@/assets/deposit/fonts/saira-bold-italic.woff2') format('woff2');
  font-style: italic;
  font-weight: 700;
  font-display: swap;
}

.profile-page,
.profile-preview {
  background: var(--ep-color-background-fill-body-default);
  color: var(--ep-color-text-default);
  font-family: 'Profile Prompt', var(--ep-font-family);
  font-size: var(--ep-font-size-m);
  line-height: 1.5;
}

.profile-page {
  min-height: calc(100vh - var(--tab-bar-height, 0px));
  min-height: calc(100dvh - var(--tab-bar-height, 0px));
}

.profile-preview {
  text-align: start;

  &:not(.is-account) {
    padding: 12px;
  }
}

.profile-modules {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 15px 12px 16px;
}

.profile-module[data-module-id='sign-out']:last-child:not(:only-child) {
  margin-top: -16px;
}

.feedback {
  position: fixed;
  z-index: 15;
  bottom: calc(var(--tab-bar-height, 0px) + 16px);
  width: 390px;
  pointer-events: none;
  text-align: center;

  span {
    display: inline-block;
    max-width: calc(100% - 24px);
    padding: 8px 12px;
    border: 1px solid var(--ep-color-border-default);
    border-radius: var(--ep-border-radius-m);
    background: var(--ep-color-background-fill-surface-raised-l2);
  }
}

.profile-dialog {
  width: min(342px, calc(100% - 24px));
  margin: auto;
  padding: 20px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);

  &::backdrop {
    background: var(--ep-neutral-black-black-60);
  }

  h2 {
    font-size: var(--ep-font-size-xl);
    font-weight: var(--ep-font-weight-medium);
  }

  p {
    margin-top: 8px;
    color: var(--ep-color-text-weak);
  }

  button {
    width: 100%;
    min-height: 40px;
    padding: 4px 12px;
    border: 1px solid var(--ep-color-border-default);
    border-radius: var(--ep-border-radius-m);
    background: var(--ep-color-background-fill-surface-raised-l2);
    cursor: pointer;

    &[aria-pressed='true'] {
      border-color: var(--ep-color-border-selected);
      color: var(--ep-color-text-selected);
    }

    &:focus-visible {
      outline: 2px solid var(--ep-color-icon-brand-primary);
      outline-offset: -2px;
    }
  }
}

.language-list {
  display: grid;
  gap: 6px;
  margin-top: 12px;
  padding: 0;
  list-style: none;
}

.dismiss {
  margin-top: 16px;
  font-weight: var(--ep-font-weight-medium);
}
</style>
