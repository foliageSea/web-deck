<script setup lang="ts">
import { useSettingsStore, type ThemeMode, type WallpaperMode, type WindowControlsStyle } from '@/stores/settings'

const settingsStore = useSettingsStore()

const themeOptions: Array<{ label: string; value: ThemeMode }> = [
  { label: '跟随系统', value: 'system' },
  { label: '深色', value: 'dark' },
  { label: '浅色', value: 'light' },
]
const wallpaperOptions: Array<{ label: string; value: WallpaperMode }> = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Mesh', value: 'mesh' },
  { label: 'Gradient', value: 'gradient' },
]
const controlsOptions: Array<{ label: string; value: WindowControlsStyle }> = [
  { label: 'macOS', value: 'mac' },
  { label: 'Windows', value: 'win' },
]
</script>

<template>
  <div class="h-full overflow-auto p-[22px]">
    <NSpace vertical size="large">
      <NFormItem label="主题">
        <NSelect :value="settingsStore.themeMode" :options="themeOptions" @update:value="settingsStore.setTheme" />
      </NFormItem>
      <NFormItem label="主色">
        <NColorPicker :value="settingsStore.primaryColor" :show-alpha="false" @update:value="settingsStore.setPrimaryColor" />
      </NFormItem>
      <NFormItem label="壁纸">
        <NSelect :value="settingsStore.wallpaper" :options="wallpaperOptions" @update:value="settingsStore.setWallpaper" />
      </NFormItem>
      <NFormItem label="窗口按钮">
        <NSelect :value="settingsStore.windowControlsStyle" :options="controlsOptions" @update:value="settingsStore.setWindowControlsStyle" />
      </NFormItem>
    </NSpace>
  </div>
</template>
