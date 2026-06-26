<script setup lang="ts">
import { computed } from 'vue'
import { Logout, Moon, Settings, Sun } from '@vicons/carbon'
import { getUiApi } from '@/lib/ui'
import { useDesktopStore } from '@/stores/desktop'
import { useSessionStore } from '@/stores/session'
import { useSettingsStore } from '@/stores/settings'

const desktopStore = useDesktopStore()
const sessionStore = useSessionStore()
const settingsStore = useSettingsStore()

const currentTime = computed(() =>
  new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date()),
)

function openSettings() {
  desktopStore.openWindow('settings')
}

function leaveDesktop() {
  const dialog = getUiApi().dialog.warning({
    title: '退出 Web Deck',
    content: '确认返回欢迎页？当前窗口状态会被清空。',
    positiveText: '退出',
    negativeText: '取消',
    onPositiveClick: () => {
      dialog.loading = true
      desktopStore.reset()
      sessionStore.end()
      dialog.loading = false
    },
  })
}
</script>

<template>
  <header
    class="absolute left-0 right-0 top-0 z-20 grid h-[var(--desktop-topbar-height)] grid-cols-[1fr_auto_1fr] items-center border-b px-[12px] backdrop-blur-[16px]"
    :class="settingsStore.isDark ? 'border-[rgba(148,163,184,0.16)] bg-[rgba(15,23,42,0.45)] text-[#e2e8f0]' : 'border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.58)] text-[#1e293b]'"
  >
    <div class="flex min-w-0 items-center gap-[8px]">
      <button class="btn-reset flex items-center gap-[8px] rounded-[12px] px-[8px] py-[3px]" type="button" @click="desktopStore.openWindow('dashboard')">
        <span class="grid h-[22px] w-[22px] place-items-center rounded-[8px] bg-[var(--app-primary-color)] text-[12px] font-800 text-white">W</span>
        <span class="truncate text-[12px] font-700 tracking-[0.02em] lt-sm:hidden">Web Deck</span>
      </button>
    </div>

    <div class="flex min-w-0 items-center justify-center gap-[8px] text-[0.88rem]">
      <span class="h-[10px] w-[10px] rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(16,185,129,0.15)]" />
      <span class="truncate text-[12px]">{{ sessionStore.displayName }}</span>
    </div>

    <div class="flex min-w-0 items-center justify-end gap-[8px]">
      <NButton quaternary circle @click="openSettings">
        <template #icon>
          <NIcon :size="16"><Settings /></NIcon>
        </template>
      </NButton>
      <NButton quaternary circle @click="settingsStore.toggleTheme">
        <template #icon>
          <NIcon :size="16"><component :is="settingsStore.isDark ? Sun : Moon" /></NIcon>
        </template>
      </NButton>
      <NButton quaternary circle @click="leaveDesktop">
        <template #icon>
          <NIcon :size="16"><Logout /></NIcon>
        </template>
      </NButton>
      <span class="text-[12px]">{{ currentTime }}</span>
    </div>
  </header>
</template>
