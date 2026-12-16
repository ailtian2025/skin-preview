<script setup lang="ts">
import CampaignView from '@/widgets/agent-activity/campaign/parts/CampaignView.vue'
import type { CampaignEmits, CampaignProps } from '@/widgets/agent-activity/campaign/types'

const props = defineProps<CampaignProps>()
const emit = defineEmits<CampaignEmits>()
</script>

<template>
  <CampaignView
    v-bind="props"
    treatment="envelope"
    @copy="emit('copy')"
    @share="emit('share', $event)"
    @team="emit('team')"
    @reward="emit('reward', $event)"
  />
</template>
