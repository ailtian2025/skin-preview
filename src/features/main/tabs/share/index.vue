<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

/** 底部导航「share」页的内容视图，对应页面 src/views/main/tabs/share/index.vue。 */
const { t } = useI18n()
</script>

<template>
  <PagePlaceholder :title="t('nav.share')" />
</template>
