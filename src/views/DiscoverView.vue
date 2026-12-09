<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

const { t } = useI18n()
</script>

<template>
  <PagePlaceholder :title="t('nav.discover')" />
</template>
