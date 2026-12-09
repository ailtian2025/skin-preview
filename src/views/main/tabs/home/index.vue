<script setup lang="ts">
import { usePageLayoutStore } from '@/stores/page-layout'
import HomeFeature from '@/features/main/tabs/home/index.vue'

const pageLayout = usePageLayoutStore()
</script>

<template>
  <HomeFeature :modules="pageLayout.visibleHome" />
</template>
