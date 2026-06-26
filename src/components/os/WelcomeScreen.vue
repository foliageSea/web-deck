<script setup lang="ts">
import { reactive } from 'vue'
import { useSessionStore } from '@/stores/session'
import { useSettingsStore } from '@/stores/settings'

const sessionStore = useSessionStore()
const settingsStore = useSettingsStore()
const form = reactive({
  name: 'Guest',
})

function enterDesktop() {
  sessionStore.start(form.name)
}
</script>

<template>
  <main class="relative grid min-h-screen place-items-center overflow-hidden p-[28px]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.42),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(168,85,247,0.42),transparent_32%),linear-gradient(135deg,#020617,#0f172a)]" />
    <section
      class="relative z-1 w-full max-w-[520px] rounded-[28px] p-[26px]"
      :class="settingsStore.isDark ? 'glass-dark' : 'glass-light'"
    >
      <div class="mb-[24px] flex items-center gap-[14px]">
        <div class="grid h-[52px] w-[52px] place-items-center rounded-[18px] bg-[var(--app-primary-color)] text-[22px] font-900 text-white shadow-[0_18px_38px_rgba(var(--app-primary-rgb),0.28)]">W</div>
        <div>
          <h1 class="m-0 text-[28px] leading-none">Web Deck</h1>
          <p class="m-0 mt-[8px] text-[13px] opacity-72">可复用的 WebOS 桌面模板</p>
        </div>
      </div>

      <NForm @submit.prevent="enterDesktop">
        <NFormItem label="显示名称">
          <NInput v-model:value="form.name" placeholder="Guest" size="large" />
        </NFormItem>
        <NButton attr-type="submit" type="primary" size="large" block>进入桌面</NButton>
      </NForm>

      <div class="mt-[20px] grid grid-cols-3 gap-[10px] text-center text-[12px] opacity-78">
        <div class="rounded-[14px] bg-[rgba(255,255,255,0.08)] p-[10px]">多窗口</div>
        <div class="rounded-[14px] bg-[rgba(255,255,255,0.08)] p-[10px]">Dock</div>
        <div class="rounded-[14px] bg-[rgba(255,255,255,0.08)] p-[10px]">主题</div>
      </div>
    </section>
  </main>
</template>
