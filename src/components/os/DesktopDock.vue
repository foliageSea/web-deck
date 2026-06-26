<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useDesktopStore } from '@/stores/desktop'
import { useSettingsStore } from '@/stores/settings'

const desktopStore = useDesktopStore()
const settingsStore = useSettingsStore()
const hoveredDockIndex = ref<number | null>(null)

function getAppWindows(appId: string) {
  return desktopStore.windows.filter((window) => window.appId === appId)
}

function isAppOpen(appId: string) {
  return getAppWindows(appId).length > 0
}

function getDockItemStyle(index: number, appId: string) {
  const hoveredIndex = hoveredDockIndex.value
  const isOpen = isAppOpen(appId)
  if (hoveredIndex === null) {
    return { '--dock-scale': '1', '--dock-lift': isOpen ? '-2px' : '0px', '--dock-spread': '0px' }
  }

  const distance = Math.abs(index - hoveredIndex)
  const scale = distance === 0 ? 1.32 : distance === 1 ? 1.14 : distance === 2 ? 1.05 : 1
  const lift = distance === 0 ? -10 : distance === 1 ? -5 : distance === 2 ? -2 : isOpen ? -2 : 0
  return { '--dock-scale': String(scale), '--dock-lift': `${lift}px`, '--dock-spread': distance === 0 ? '8px' : '0px' }
}

function openApp(appId: string) {
  const windows = getAppWindows(appId)
  if (windows.length === 1 && windows[0]) {
    desktopStore.restoreWindow(windows[0].id)
    return
  }

  desktopStore.openWindow(appId)
}
</script>

<template>
  <footer
    class="desktop-dock absolute bottom-[12px] left-1/2 z-20 flex translate-x-[-50%] items-center gap-[12px] rounded-[24px] p-[10px] backdrop-blur-[16px]"
    :class="settingsStore.isDark ? 'border border-[rgba(148,163,184,0.16)] bg-[rgba(15,23,42,0.3)]' : 'border border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.36)]'"
  >
    <div
      v-for="(app, index) in desktopStore.dockApps"
      :key="app.id"
      class="dock-entry"
      @mouseenter="hoveredDockIndex = index"
      @mouseleave="hoveredDockIndex = null"
    >
      <NTooltip>
        <template #trigger>
          <button
            class="dock-item relative flex h-[52px] w-[52px] items-center justify-center rounded-[16px] border-0 p-0 transition-[transform,background-color,margin] duration-[180ms] ease-out cursor-pointer"
            :class="[
              settingsStore.isDark ? 'bg-[rgba(30,41,59,0.72)] text-[#e2e8f0]' : 'bg-[rgba(241,245,249,0.88)] text-[#1e293b]',
              isAppOpen(app.id) ? 'ring-1 ring-[var(--app-primary-border)]' : '',
            ]"
            :style="getDockItemStyle(index, app.id)"
            type="button"
            @click="openApp(app.id)"
          >
            <AppIcon :name="app.icon" :size="24" />
            <span v-if="isAppOpen(app.id)" class="absolute bottom-[4px] left-1/2 h-[6px] w-[6px] translate-x-[-50%] rounded-full bg-[var(--app-primary-color)]" />
          </button>
        </template>
        {{ app.title }}
      </NTooltip>
    </div>
  </footer>
</template>

<style scoped>
.dock-entry {
  display: flex;
  align-items: flex-end;
}

.dock-item {
  margin-inline: var(--dock-spread, 0);
  transform: translateY(var(--dock-lift, 0)) scale(var(--dock-scale, 1));
  transform-origin: center bottom;
  will-change: transform;
}

@media (max-width: 768px) {
  .desktop-dock {
    width: calc(100% - 20px);
    justify-content: space-between;
    gap: 6px;
  }
}
</style>
