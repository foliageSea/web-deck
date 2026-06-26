<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useDesktopStore } from '@/stores/desktop'
import { useSettingsStore } from '@/stores/settings'
import DesktopDock from '@/components/os/DesktopDock.vue'
import DesktopTopBar from '@/components/os/DesktopTopBar.vue'
import DesktopWindow from '@/components/os/DesktopWindow.vue'
import DesktopWindowSwitcher from '@/components/os/DesktopWindowSwitcher.vue'

const desktopStore = useDesktopStore()
const settingsStore = useSettingsStore()
const switcherVisible = ref(false)
const switcherIndex = ref(0)
const switcherWindows = ref<typeof desktopStore.windows>([])

const windows = computed(() => desktopStore.windows)
const wallpaperClass = computed(() => `wallpaper-${settingsStore.wallpaper}`)

function selectWindow(index: number) {
  const targetWindow = switcherWindows.value[index]
  if (!targetWindow) {
    return
  }

  desktopStore.focusWindow(targetWindow.id)
  switcherVisible.value = false
}

function isEditableTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && Boolean(target.closest('input, textarea, select, [contenteditable]'))
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && switcherVisible.value) {
    event.preventDefault()
    switcherVisible.value = false
    return
  }

  if (event.key === 'Escape' && !isEditableTarget(event.target) && desktopStore.activeWindowId) {
    event.preventDefault()
    desktopStore.closeWindow(desktopStore.activeWindowId)
    return
  }

  const isSwitchKey =
    (event.ctrlKey && event.key === 'Tab') ||
    (event.altKey && (event.key === '`' || event.code === 'Backquote'))
  if (!isSwitchKey) {
    return
  }

  const sortedWindows = [...desktopStore.windows].sort((left, right) => right.zIndex - left.zIndex)
  if (sortedWindows.length < 2) {
    return
  }

  event.preventDefault()
  if (!switcherVisible.value) {
    switcherWindows.value = sortedWindows
    switcherVisible.value = true
    switcherIndex.value = event.shiftKey ? sortedWindows.length - 1 : 1
    return
  }

  switcherIndex.value = event.shiftKey
    ? (switcherIndex.value - 1 + switcherWindows.value.length) % switcherWindows.value.length
    : (switcherIndex.value + 1) % switcherWindows.value.length
}

function handleKeyUp(event: KeyboardEvent) {
  if ((event.key === 'Control' || event.key === 'Alt') && switcherVisible.value) {
    selectWindow(switcherIndex.value)
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown, true)
  window.addEventListener('keyup', handleKeyUp, true)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown, true)
  window.removeEventListener('keyup', handleKeyUp, true)
})
</script>

<template>
  <div
    class="desktop-shell relative h-full min-h-screen overflow-hidden [--desktop-topbar-height:40px] [--desktop-dock-bottom-gap:12px] [--desktop-dock-height:72px] [--desktop-dock-safe-area:calc(var(--desktop-dock-bottom-gap)_+_var(--desktop-dock-height))]"
  >
    <div class="absolute inset-0" :class="wallpaperClass" />
    <div class="absolute inset-0 bg-[rgba(2,6,23,0.12)] [backdrop-filter:saturate(112%)]" />
    <DesktopTopBar />
    <main class="absolute z-0 [inset:var(--desktop-topbar-height)_0_var(--desktop-dock-safe-area)]">
      <TransitionGroup name="desktop-window-anim" tag="div" class="relative h-full w-full">
        <DesktopWindow v-for="window in windows" :key="window.id" :window="window" />
      </TransitionGroup>
    </main>
    <DesktopDock />
    <DesktopWindowSwitcher
      v-if="switcherVisible"
      :selected-index="switcherIndex"
      :windows="switcherWindows"
      @select="selectWindow"
    />
  </div>
</template>

<style scoped>
.desktop-window-anim-enter-active,
.desktop-window-anim-leave-active {
  transition: all 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

.desktop-window-anim-enter-from,
.desktop-window-anim-leave-to {
  opacity: 0;
  transform: scale(0.96) translateY(10px);
}

.wallpaper-aurora {
  background:
    radial-gradient(circle at 18% 18%, rgba(34, 211, 238, 0.46), transparent 28%),
    radial-gradient(circle at 82% 24%, rgba(168, 85, 247, 0.5), transparent 32%),
    radial-gradient(circle at 50% 88%, rgba(16, 185, 129, 0.3), transparent 34%),
    linear-gradient(135deg, #020617 0%, #0f172a 52%, #111827 100%);
}

.wallpaper-mesh {
  background:
    radial-gradient(circle at 16% 80%, rgba(14, 165, 233, 0.34), transparent 28%),
    radial-gradient(circle at 72% 18%, rgba(244, 114, 182, 0.34), transparent 30%),
    linear-gradient(120deg, #172554, #312e81 46%, #581c87);
}

.wallpaper-gradient {
  background: linear-gradient(135deg, #0f766e 0%, #0891b2 42%, #2563eb 100%);
}
</style>
