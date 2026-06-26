import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const THEME_STORAGE_KEY = 'web-deck.theme'
const PRIMARY_COLOR_STORAGE_KEY = 'web-deck.primaryColor'
const WALLPAPER_STORAGE_KEY = 'web-deck.wallpaper'
const WINDOW_CONTROLS_STYLE_STORAGE_KEY = 'web-deck.windowControlsStyle'

export type ThemeMode = 'dark' | 'light' | 'system'
export type WindowControlsStyle = 'mac' | 'win'
export type WallpaperMode = 'aurora' | 'mesh' | 'gradient'

function getStoredTheme(): ThemeMode {
  const value = window.localStorage.getItem(THEME_STORAGE_KEY)
  return value === 'dark' || value === 'light' || value === 'system' ? value : 'system'
}

function getStoredControlsStyle(): WindowControlsStyle {
  const value = window.localStorage.getItem(WINDOW_CONTROLS_STYLE_STORAGE_KEY)
  return value === 'mac' || value === 'win' ? value : 'mac'
}

function getStoredWallpaper(): WallpaperMode {
  const value = window.localStorage.getItem(WALLPAPER_STORAGE_KEY)
  return value === 'aurora' || value === 'mesh' || value === 'gradient' ? value : 'aurora'
}

function normalizePrimaryColor(value: unknown) {
  return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value) ? value.toLowerCase() : '#0891b2'
}

export const useSettingsStore = defineStore('settings', () => {
  const prefersDark = ref(window.matchMedia('(prefers-color-scheme: dark)').matches)
  const primaryColor = ref(normalizePrimaryColor(window.localStorage.getItem(PRIMARY_COLOR_STORAGE_KEY)))
  const themeMode = ref<ThemeMode>(getStoredTheme())
  const wallpaper = ref<WallpaperMode>(getStoredWallpaper())
  const windowControlsStyle = ref<WindowControlsStyle>(getStoredControlsStyle())

  const isDark = computed(() => (themeMode.value === 'system' ? prefersDark.value : themeMode.value === 'dark'))

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', (event) => {
    prefersDark.value = event.matches
  })

  watch(themeMode, (value) => window.localStorage.setItem(THEME_STORAGE_KEY, value), {
    immediate: true,
  })
  watch(primaryColor, (value) => window.localStorage.setItem(PRIMARY_COLOR_STORAGE_KEY, value), {
    immediate: true,
  })
  watch(wallpaper, (value) => window.localStorage.setItem(WALLPAPER_STORAGE_KEY, value), {
    immediate: true,
  })
  watch(
    windowControlsStyle,
    (value) => window.localStorage.setItem(WINDOW_CONTROLS_STYLE_STORAGE_KEY, value),
    { immediate: true },
  )

  function setPrimaryColor(color: string) {
    primaryColor.value = normalizePrimaryColor(color)
  }

  function setTheme(mode: ThemeMode) {
    themeMode.value = mode
  }

  function setWallpaper(mode: WallpaperMode) {
    wallpaper.value = mode
  }

  function setWindowControlsStyle(style: WindowControlsStyle) {
    windowControlsStyle.value = style
  }

  function toggleTheme() {
    themeMode.value = isDark.value ? 'light' : 'dark'
  }

  return {
    isDark,
    primaryColor,
    setPrimaryColor,
    setTheme,
    setWallpaper,
    setWindowControlsStyle,
    themeMode,
    toggleTheme,
    wallpaper,
    windowControlsStyle,
  }
})
