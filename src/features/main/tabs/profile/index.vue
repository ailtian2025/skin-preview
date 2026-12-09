<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

/** 底部导航「profile」页的内容视图，对应页面 src/views/main/tabs/profile/index.vue。 */
const { t } = useI18n()
</script>

<template>
  <PagePlaceholder :title="t('nav.profile')" />
</template>
