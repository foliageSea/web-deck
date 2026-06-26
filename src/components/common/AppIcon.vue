<script setup lang="ts">
import { computed } from 'vue'
import { ApplicationWeb, ChartLine, Document, Settings, Terminal } from '@vicons/carbon'
import { Globe } from '@lucide/vue'
import type { Component } from 'vue'
import type { AppIconKey } from '@/types/desktop'

const props = withDefaults(
  defineProps<{
    color?: string
    name: AppIconKey
    size?: number
  }>(),
  {
    size: 18,
  },
)

const iconMap: Record<AppIconKey, Component> = {
  app: ApplicationWeb,
  browser: Globe,
  dashboard: ChartLine,
  notes: Document,
  settings: Settings,
  terminal: Terminal,
}

const icon = computed(() => iconMap[props.name])
</script>

<template>
  <NIcon :color="color" :size="size">
    <component :is="icon" />
  </NIcon>
</template>
