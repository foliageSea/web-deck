<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useDesktopStore } from '@/stores/desktop'
import { useSettingsStore } from '@/stores/settings'

const desktopStore = useDesktopStore()
const settingsStore = useSettingsStore()
const hoveredDockIndex = ref<number | null>(null)
const selectorTarget = ref<HTMLElement | null>(null)
const selectorPanel = ref<HTMLElement | null>(null)
const selectorAppId = ref<string | null>(null)
const selectorPosition = ref<{ x: number; y: number } | null>(null)
const contextMenu = ref<{ appId: string; x: number; y: number } | null>(null)

const selectorWindows = computed(() => {
  const appId = selectorAppId.value
  return appId ? getAppWindows(appId) : []
})

const contextMenuOptions = computed(() => {
  const appId = contextMenu.value?.appId
  if (!appId) {
    return []
  }

  const hasWindows = getAppWindows(appId).length > 0
  return [
    { key: 'new', label: '新建窗口', disabled: !desktopStore.canOpenWindow(appId) },
    ...(hasWindows ? [{ key: 'close-all', label: '关闭全部窗口' }] : []),
  ]
})

function closeSelector() {
  selectorAppId.value = null
  selectorPosition.value = null
}

function closeContextMenu() {
  contextMenu.value = null
}

function handleGlobalPointerDown(event: PointerEvent) {
  const target = event.target
  if (!(target instanceof Node)) {
    return
  }

  if (!selectorAppId.value) {
    return
  }

  if (selectorTarget.value?.contains(target) || selectorPanel.value?.contains(target)) {
    return
  }

  closeSelector()
}

onMounted(() => {
  window.addEventListener('pointerdown', handleGlobalPointerDown, true)
})

onUnmounted(() => {
  window.removeEventListener('pointerdown', handleGlobalPointerDown, true)
})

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

function activateWindow(windowId: string) {
  desktopStore.restoreWindow(windowId)
  closeSelector()
  closeContextMenu()
}

function openNewWindow(appId: string) {
  desktopStore.openWindow(appId)
  closeSelector()
  closeContextMenu()
}

function closeAppWindows(appId: string) {
  desktopStore.closeAppWindows(appId)
  closeSelector()
  closeContextMenu()
}

function openApp(event: MouseEvent, appId: string) {
  closeContextMenu()

  if (selectorAppId.value === appId) {
    closeSelector()
    return
  }

  const windows = getAppWindows(appId)
  if (windows.length === 0) {
    desktopStore.openWindow(appId)
    return
  }

  if (windows.length === 1 && windows[0]) {
    desktopStore.restoreWindow(windows[0].id)
    return
  }

  const currentTarget = event.currentTarget
  if (currentTarget instanceof HTMLElement) {
    const rect = currentTarget.getBoundingClientRect()
    selectorPosition.value = {
      x: rect.left + rect.width / 2,
      y: rect.top - 12,
    }
  }

  selectorAppId.value = appId
}

function handleContextMenu(event: MouseEvent, appId: string) {
  event.preventDefault()
  closeSelector()
  contextMenu.value = {
    appId,
    x: event.clientX,
    y: event.clientY,
  }
}

function handleTriggerKeydown(event: KeyboardEvent, appId: string) {
  if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) {
    return
  }

  event.preventDefault()
  const target = event.currentTarget
  if (!(target instanceof HTMLElement)) {
    return
  }

  const rect = target.getBoundingClientRect()
  closeSelector()
  contextMenu.value = {
    appId,
    x: rect.left + rect.width / 2,
    y: rect.top,
  }
}

function handleContextMenuSelect(key: string | number) {
  const appId = contextMenu.value?.appId
  if (!appId) {
    return
  }

  if (key === 'new') {
    openNewWindow(appId)
    return
  }

  if (key === 'close-all') {
    closeAppWindows(appId)
    return
  }

  closeContextMenu()
}
</script>

<template>
  <footer
    ref="selectorTarget"
    class="desktop-dock absolute bottom-[12px] left-1/2 z-20 flex translate-x-[-50%] items-center gap-[12px] rounded-[24px] p-[10px] backdrop-blur-[16px]"
    :class="settingsStore.isDark ? 'border border-[rgba(148,163,184,0.16)] bg-[rgba(15,23,42,0.3)]' : 'border border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.36)]'"
    @contextmenu.prevent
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
            :aria-label="app.title"
            @click="openApp($event, app.id)"
            @contextmenu="handleContextMenu($event, app.id)"
            @keydown="handleTriggerKeydown($event, app.id)"
          >
            <AppIcon :name="app.icon" :size="24" />
            <span v-if="isAppOpen(app.id)" class="absolute bottom-[4px] left-1/2 h-[6px] w-[6px] translate-x-[-50%] rounded-full bg-[var(--app-primary-color)]" />
          </button>
        </template>
        {{ app.title }}
      </NTooltip>
    </div>

    <Teleport to="body">
      <div
        v-if="selectorAppId && selectorPosition"
        ref="selectorPanel"
        class="fixed z-[9999] w-[220px] translate-x-[-50%] translate-y-[-100%] rounded-[16px] p-[10px]"
        :class="settingsStore.isDark ? 'glass-dark' : 'glass-light'"
        :style="{
          left: `${selectorPosition.x}px`,
          top: `${selectorPosition.y}px`,
        }"
      >
        <div class="mb-[8px] text-[0.78rem] opacity-70">选择窗口</div>
        <button
          v-for="window in selectorWindows"
          :key="window.id"
          type="button"
          class="mb-[6px] flex w-full items-center justify-between rounded-[12px] border-0 px-[10px] py-[8px] cursor-pointer"
          :class="settingsStore.isDark ? 'bg-[rgba(30,41,59,0.7)] text-[#e2e8f0] hover:bg-[rgba(51,65,85,0.92)]' : 'bg-[rgba(241,245,249,0.92)] text-[#1e293b] hover:bg-[rgba(226,232,240,0.96)]'"
          @click="activateWindow(window.id)"
        >
          <span>{{ window.title }}</span>
          <span
            v-if="desktopStore.activeWindowId === window.id"
            class="h-[8px] w-[8px] rounded-full bg-[var(--app-primary-color)]"
          />
        </button>
        <div class="mt-[8px] flex gap-[8px]">
          <NButton secondary size="small" :disabled="!selectorAppId || !desktopStore.canOpenWindow(selectorAppId)" @click="selectorAppId && openNewWindow(selectorAppId)">新建窗口</NButton>
          <NButton tertiary size="small" type="error" :disabled="!selectorAppId" @click="selectorAppId && closeAppWindows(selectorAppId)">关闭全部</NButton>
        </div>
      </div>
    </Teleport>

    <NDropdown
      placement="bottom-start"
      trigger="manual"
      :show="Boolean(contextMenu)"
      :x="contextMenu?.x ?? 0"
      :y="contextMenu?.y ?? 0"
      :options="contextMenuOptions"
      @clickoutside="closeContextMenu"
      @select="handleContextMenuSelect"
    />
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
