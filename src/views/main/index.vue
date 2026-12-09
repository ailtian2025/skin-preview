<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import TabLayout from '@/features/layout/TabLayout.vue'

const route = useRoute()
const router = useRouter()

const active = computed(() => String(route.name ?? ''))

function onSelect(name: string) {
  if (name !== route.name) router.push({ name })
}
</script>

<template>
  <TabLayout :active="active" @select="onSelect">
    <RouterView />
  </TabLayout>
</template>
