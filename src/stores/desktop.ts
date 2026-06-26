import { defineStore } from 'pinia'
import { desktopApps } from '@/apps/registry'
import type { DesktopAppConfig, DesktopWindowState } from '@/types/desktop'

const windowCloseAnimationMs = 180
const maxWindowsPerApp = 8

function getTopVisibleWindow(windows: DesktopWindowState[]) {
  return [...windows]
    .filter((window) => !window.isMinimized && !window.isClosing)
    .sort((left, right) => right.zIndex - left.zIndex)[0]
}

export const useDesktopStore = defineStore('desktop', {
  state: () => ({
    activeWindowId: null as string | null,
    apps: desktopApps as Record<string, DesktopAppConfig>,
    nextZIndex: 100,
    windows: [] as DesktopWindowState[],
  }),
  getters: {
    dockApps: (state) => Object.values(state.apps).filter((app) => !app.hide),
  },
  actions: {
    canOpenWindow(appId: string) {
      return this.windows.filter((window) => window.appId === appId && !window.isClosing).length < maxWindowsPerApp
    },
    closeAppWindows(appId: string) {
      this.windows
        .filter((window) => window.appId === appId)
        .forEach((window) => {
          this.closeWindow(window.id)
        })
    },
    closeWindow(id: string) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (!targetWindow || targetWindow.isClosing) {
        return
      }

      targetWindow.isClosing = true
      if (this.activeWindowId === id) {
        this.activeWindowId = getTopVisibleWindow(this.windows)?.id ?? null
      }

      window.setTimeout(() => {
        const index = this.windows.findIndex((item) => item.id === id)
        if (index >= 0) {
          this.windows.splice(index, 1)
        }
      }, windowCloseAnimationMs)
    },
    focusWindow(id: string) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (!targetWindow || targetWindow.isClosing) {
        return
      }

      targetWindow.isMinimized = false
      targetWindow.zIndex = this.nextZIndex++
      this.activeWindowId = id
    },
    maximizeWindow(id: string) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (!targetWindow || targetWindow.isClosing) {
        return
      }

      targetWindow.isMaximized = !targetWindow.isMaximized
      this.focusWindow(id)
    },
    minimizeWindow(id: string) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (!targetWindow || targetWindow.isClosing) {
        return
      }

      targetWindow.isMinimized = true
      if (this.activeWindowId === id) {
        this.activeWindowId = getTopVisibleWindow(this.windows)?.id ?? null
      }
    },
    openWindow(appId: string, props?: Record<string, unknown>) {
      const app = this.apps[appId]
      if (!app) {
        return
      }

      if (!this.canOpenWindow(appId)) {
        window.alert(`最多只能打开 ${maxWindowsPerApp} 个同类窗口。`)
        return
      }

      const minWidth = app.minWidth ?? 320
      const minHeight = app.minHeight ?? 240
      const width = Math.max(app.width ?? 800, minWidth)
      const height = Math.max(app.height ?? 560, minHeight)
      const topBarHeight = 40
      const dockSafeArea = 84
      const edgeGap = 16
      const availableHeight = Math.max(0, window.innerHeight - topBarHeight - dockSafeArea)
      const id = `${appId}-${Date.now()}-${Math.round(Math.random() * 1000)}`

      this.windows.push({
        appId,
        component: app.component,
        height,
        icon: app.icon,
        id,
        isClosing: false,
        isMaximized: false,
        isMinimized: false,
        minHeight,
        minWidth,
        props,
        title: typeof props?.title === 'string' ? props.title : app.title,
        width,
        x: Math.max(edgeGap, Math.round((window.innerWidth - width) / 2)),
        y: Math.max(edgeGap, Math.round((availableHeight - height) / 2)),
        zIndex: this.nextZIndex++,
      })
      this.activeWindowId = id
    },
    reset() {
      this.activeWindowId = null
      this.nextZIndex = 100
      this.windows = []
    },
    restoreWindow(id: string) {
      this.focusWindow(id)
    },
    updateWindowPosition(id: string, x: number, y: number) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (targetWindow) {
        targetWindow.x = x
        targetWindow.y = y
      }
    },
    updateWindowSize(id: string, width: number, height: number) {
      const targetWindow = this.windows.find((window) => window.id === id)
      if (targetWindow) {
        targetWindow.width = Math.max(targetWindow.minWidth, width)
        targetWindow.height = Math.max(targetWindow.minHeight, height)
      }
    },
  },
})
