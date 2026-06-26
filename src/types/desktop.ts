import type { Component } from 'vue'

export type AppIconKey = 'app' | 'browser' | 'dashboard' | 'notes' | 'settings' | 'terminal'

export interface DesktopAppConfig {
  component: Component
  height?: number
  hide?: boolean
  icon: AppIconKey
  id: string
  minHeight?: number
  minWidth?: number
  title: string
  width?: number
}

export interface DesktopWindowState {
  appId: string
  component: Component
  height: number
  icon: AppIconKey
  id: string
  isClosing: boolean
  isMaximized: boolean
  isMinimized: boolean
  minHeight: number
  minWidth: number
  props?: Record<string, unknown>
  title: string
  width: number
  x: number
  y: number
  zIndex: number
}
