<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import {
  darkTheme,
  dateZhCN,
  NConfigProvider,
  NDialogProvider,
  NGlobalStyle,
  NMessageProvider,
  NNotificationProvider,
  zhCN,
  type GlobalThemeOverrides,
} from 'naive-ui'
import UiApiBridge from '@/components/common/UiApiBridge.vue'
import DesktopShell from '@/components/os/DesktopShell.vue'
import WelcomeScreen from '@/components/os/WelcomeScreen.vue'
import { useSessionStore } from '@/stores/session'
import { useSettingsStore } from '@/stores/settings'

const sessionStore = useSessionStore()
const settingsStore = useSettingsStore()

const theme = computed(() => (settingsStore.isDark ? darkTheme : null))
const themeOverrides = computed<GlobalThemeOverrides>(() => ({
  common: {
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    primaryColor: settingsStore.primaryColor,
    primaryColorHover: settingsStore.primaryColor,
    primaryColorPressed: settingsStore.primaryColor,
    primaryColorSuppl: settingsStore.primaryColor,
  },
}))

function hexToRgb(color: string) {
  const value = Number.parseInt(color.replace('#', ''), 16)
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`
}

watchEffect(() => {
  const primaryRgb = hexToRgb(settingsStore.primaryColor)
  document.documentElement.dataset.theme = settingsStore.isDark ? 'dark' : 'light'
  document.documentElement.style.setProperty('--app-primary-color', settingsStore.primaryColor)
  document.documentElement.style.setProperty('--app-primary-rgb', primaryRgb)
  document.documentElement.style.setProperty('--app-primary-border', `rgba(${primaryRgb}, 0.55)`)
  document.documentElement.style.setProperty('--app-primary-soft', `rgba(${primaryRgb}, 0.16)`)
  document.documentElement.style.setProperty('--app-primary-soft-strong', `rgba(${primaryRgb}, 0.24)`)
})
</script>

<template>
  <NConfigProvider :theme="theme" :theme-overrides="themeOverrides" :locale="zhCN" :date-locale="dateZhCN">
    <NDialogProvider>
      <NNotificationProvider>
        <NMessageProvider>
          <NGlobalStyle />
          <UiApiBridge />
          <Transition name="fade" mode="out-in">
            <DesktopShell v-if="sessionStore.isStarted" />
            <WelcomeScreen v-else />
          </Transition>
        </NMessageProvider>
      </NNotificationProvider>
    </NDialogProvider>
  </NConfigProvider>
</template>
