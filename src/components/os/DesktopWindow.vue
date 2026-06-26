<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { Minus, Square, X } from '@lucide/vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useDesktopStore } from '@/stores/desktop'
import { useSettingsStore } from '@/stores/settings'
import type { DesktopWindowState } from '@/types/desktop'

const props = defineProps<{
  window: DesktopWindowState
}>()

const desktopStore = useDesktopStore()
const settingsStore = useSettingsStore()
const isDragging = ref(false)
const isResizing = ref(false)
let dragOffsetX = 0
let dragOffsetY = 0
let resizeStartWidth = 0
let resizeStartHeight = 0
let resizeStartClientX = 0
let resizeStartClientY = 0

const windowStyle = computed(() => {
  if (props.window.isMaximized) {
    return {
      bottom: '0',
      left: '0',
      right: '0',
      top: '0',
      zIndex: props.window.zIndex,
    }
  }

  return {
    height: `${props.window.height}px`,
    left: `${props.window.x}px`,
    minHeight: `${props.window.minHeight}px`,
    minWidth: `${props.window.minWidth}px`,
    top: `${props.window.y}px`,
    width: `${props.window.width}px`,
    zIndex: props.window.zIndex,
  }
})
const isMacWindowControls = computed(() => settingsStore.windowControlsStyle === 'mac')

function focusWindow() {
  desktopStore.focusWindow(props.window.id)
}

function closeWindow() {
  desktopStore.closeWindow(props.window.id)
}

function startDrag(event: MouseEvent) {
  if (event.target instanceof HTMLElement && event.target.closest('[data-window-control-action]')) {
    return
  }

  if (props.window.isMaximized) {
    return
  }

  focusWindow()
  isDragging.value = true
  dragOffsetX = event.clientX - props.window.x
  dragOffsetY = event.clientY - props.window.y
  window.addEventListener('mousemove', handleDrag)
  window.addEventListener('mouseup', stopDrag)
}

function handleDrag(event: MouseEvent) {
  if (!isDragging.value || props.window.isMaximized) {
    return
  }

  desktopStore.updateWindowPosition(props.window.id, event.clientX - dragOffsetX, Math.max(0, event.clientY - dragOffsetY))
}

function stopDrag() {
  isDragging.value = false
  window.removeEventListener('mousemove', handleDrag)
  window.removeEventListener('mouseup', stopDrag)
}

function startResize(event: MouseEvent) {
  if (props.window.isMaximized) {
    return
  }

  focusWindow()
  isResizing.value = true
  resizeStartWidth = props.window.width
  resizeStartHeight = props.window.height
  resizeStartClientX = event.clientX
  resizeStartClientY = event.clientY
  window.addEventListener('mousemove', handleResize)
  window.addEventListener('mouseup', stopResize)
}

function handleResize(event: MouseEvent) {
  if (!isResizing.value || props.window.isMaximized) {
    return
  }

  desktopStore.updateWindowSize(
    props.window.id,
    resizeStartWidth + event.clientX - resizeStartClientX,
    resizeStartHeight + event.clientY - resizeStartClientY,
  )
}

function stopResize() {
  isResizing.value = false
  window.removeEventListener('mousemove', handleResize)
  window.removeEventListener('mouseup', stopResize)
}

onUnmounted(() => {
  window.removeEventListener('mousemove', handleDrag)
  window.removeEventListener('mouseup', stopDrag)
  window.removeEventListener('mousemove', handleResize)
  window.removeEventListener('mouseup', stopResize)
})
</script>

<template>
  <section
    class="absolute flex flex-col overflow-hidden rounded-[20px] opacity-100 transition-[opacity,transform,box-shadow] duration-[220ms] ease-in-out"
    :class="[
      settingsStore.isDark
        ? 'shadow-[0_22px_48px_rgba(0,0,0,0.56),0_0_0_1px_rgba(255,255,255,0.08)]'
        : 'shadow-[0_22px_48px_rgba(15,23,42,0.20),0_0_0_1px_rgba(15,23,42,0.06)]',
      {
        'pointer-events-none opacity-0 scale-[0.94] translate-y-[12px]': window.isClosing,
        'rounded-[8px]': !isMacWindowControls,
        'rounded-none shadow-none': window.isMaximized,
        'invisible pointer-events-none opacity-0 scale-[0.92] translate-y-[14px]': window.isMinimized,
        'transition-none': isDragging || isResizing,
      },
    ]"
    :style="windowStyle"
    @mousedown="focusWindow"
  >
    <header
      class="relative flex h-[48px] items-center justify-between gap-[12px] border-b px-[14px] backdrop-blur-[18px]"
      :class="settingsStore.isDark ? 'border-[rgba(148,163,184,0.14)] bg-[rgba(0,0,0,0.58)]' : 'border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.62)]'"
      @dblclick="desktopStore.maximizeWindow(window.id)"
      @mousedown.prevent="startDrag"
    >
      <div v-if="isMacWindowControls" class="flex items-center gap-[8px]" @mousedown.stop>
        <button data-window-control-action class="mac-control bg-[#ff5f57]" type="button" @click="closeWindow" />
        <button data-window-control-action class="mac-control bg-[#febc2e]" type="button" @click="desktopStore.minimizeWindow(window.id)" />
        <button data-window-control-action class="mac-control bg-[#28c840]" type="button" @click="desktopStore.maximizeWindow(window.id)" />
      </div>
      <div v-else class="min-w-[36px]" />

      <div class="pointer-events-none absolute left-1/2 flex max-w-[min(65%,calc(100%_-_140px))] translate-x-[-50%] items-center gap-[8px] truncate-line font-600" :class="settingsStore.isDark ? 'text-[#f8fafc]' : 'text-[#0f172a]'">
        <AppIcon :name="window.icon" :size="16" />
        <span class="truncate-line">{{ window.title }}</span>
      </div>

      <div class="flex min-w-[36px] items-center justify-end" :class="isMacWindowControls ? 'gap-[8px]' : 'gap-0 -mr-[14px]'" @mousedown.stop>
        <template v-if="!isMacWindowControls">
          <button data-window-control-action class="win-control" type="button" @click="desktopStore.minimizeWindow(window.id)">
            <NIcon :size="16"><Minus /></NIcon>
          </button>
          <button data-window-control-action class="win-control" type="button" @click="desktopStore.maximizeWindow(window.id)">
            <NIcon :size="14"><Square /></NIcon>
          </button>
          <button data-window-control-action class="win-control hover:bg-[#c42b1c] hover:text-white" type="button" @click="closeWindow">
            <NIcon :size="16"><X /></NIcon>
          </button>
        </template>
      </div>
    </header>

    <div class="min-h-0 flex-1 backdrop-blur-[22px]" :class="settingsStore.isDark ? 'bg-[rgba(0,0,0,0.72)]' : 'bg-[rgba(255,255,255,0.76)]'">
      <component :is="window.component" :window-id="window.id" v-bind="window.props" />
    </div>

    <div v-if="!window.isMaximized" class="absolute bottom-0 right-0 h-[18px] w-[18px] cursor-nwse-resize" @mousedown.prevent="startResize" />
  </section>
</template>

<style scoped>
.mac-control {
  width: 12px;
  height: 12px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
}

.win-control {
  display: inline-flex;
  width: 46px;
  height: 48px;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
</style>
