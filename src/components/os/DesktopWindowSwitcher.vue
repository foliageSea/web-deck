<script setup lang="ts">
import AppIcon from '@/components/common/AppIcon.vue'
import { useSettingsStore } from '@/stores/settings'
import type { DesktopWindowState } from '@/types/desktop'

defineProps<{
  selectedIndex: number
  windows: DesktopWindowState[]
}>()

defineEmits<{
  select: [index: number]
}>()

const settingsStore = useSettingsStore()
</script>

<template>
  <div class="fixed inset-0 z-[999] grid place-items-center bg-[rgba(2,6,23,0.18)] backdrop-blur-[2px]">
    <div
      class="flex max-w-[min(720px,92vw)] gap-[12px] overflow-hidden rounded-[24px] p-[16px]"
      :class="settingsStore.isDark ? 'glass-dark' : 'glass-light'"
    >
      <button
        v-for="(window, index) in windows"
        :key="window.id"
        class="btn-reset flex w-[132px] flex-col items-center gap-[10px] rounded-[18px] p-[14px] transition-colors"
        :class="index === selectedIndex ? 'bg-[var(--app-primary-soft-strong)] outline outline-1 outline-[var(--app-primary-border)]' : ''"
        type="button"
        @click="$emit('select', index)"
      >
        <div class="grid h-[48px] w-[48px] place-items-center rounded-[16px] bg-[var(--app-primary-soft)]">
          <AppIcon :name="window.icon" :size="24" />
        </div>
        <span class="w-full truncate-line text-center text-[12px] font-600">{{ window.title }}</span>
      </button>
    </div>
  </div>
</template>
