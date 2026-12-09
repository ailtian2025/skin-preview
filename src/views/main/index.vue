<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { usePageLayoutStore } from '@/stores/page-layout'
import MainFeature from '@/features/main/index.vue'

const route = useRoute()
const router = useRouter()
const pageLayout = usePageLayoutStore()

const active = computed(() => String(route.name ?? ''))

function onSelect(name: string) {
  if (name !== route.name) router.push({ name })
}
</script>

<template>
  <MainFeature :active="active" :tab-bar="pageLayout.layout.tabBar" @select="onSelect">
    <RouterView />
  </MainFeature>
</template>
