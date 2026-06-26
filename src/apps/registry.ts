import { markRaw } from 'vue'
import type { DesktopAppConfig } from '@/types/desktop'
import BrowserApp from '@/apps/system/BrowserApp.vue'
import DashboardApp from '@/apps/system/DashboardApp.vue'
import NotesApp from '@/apps/system/NotesApp.vue'
import SettingsApp from '@/apps/system/SettingsApp.vue'

export const desktopApps: Record<string, DesktopAppConfig> = {
  dashboard: {
    component: markRaw(DashboardApp),
    height: 620,
    icon: 'dashboard',
    id: 'dashboard',
    minHeight: 460,
    minWidth: 720,
    title: '仪表盘',
    width: 960,
  },
  notes: {
    component: markRaw(NotesApp),
    height: 560,
    icon: 'notes',
    id: 'notes',
    minHeight: 420,
    minWidth: 560,
    title: '便签',
    width: 760,
  },
  browser: {
    component: markRaw(BrowserApp),
    height: 680,
    icon: 'browser',
    id: 'browser',
    minHeight: 480,
    minWidth: 760,
    title: '浏览器',
    width: 1080,
  },
  settings: {
    component: markRaw(SettingsApp),
    height: 560,
    icon: 'settings',
    id: 'settings',
    minHeight: 420,
    minWidth: 480,
    title: '设置',
    width: 560,
  },
}
