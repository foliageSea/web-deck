<script setup lang="ts">
const cards = [
  { label: '窗口系统', value: 'Ready', detail: '拖拽、缩放、最小化、最大化' },
  { label: '应用注册', value: '4 Apps', detail: '修改 src/apps/registry.ts 扩展' },
  { label: '主题', value: 'Local', detail: '状态保存到 localStorage' },
]
</script>

<template>
  <div class="h-full overflow-auto p-[24px]">
    <div class="mb-[22px]">
      <h2 class="m-0 text-[26px]">WebOS Starter</h2>
      <p class="m-0 mt-[8px] opacity-72">这是一个无业务耦合的桌面模板，可替换为你的产品模块。</p>
    </div>
    <div class="grid grid-cols-3 gap-[14px] lt-lg:grid-cols-1">
      <div v-for="card in cards" :key="card.label" class="rounded-[20px] border border-[rgba(148,163,184,0.18)] bg-[rgba(255,255,255,0.08)] p-[18px]">
        <div class="text-[13px] opacity-70">{{ card.label }}</div>
        <div class="mt-[10px] text-[24px] font-800">{{ card.value }}</div>
        <div class="mt-[8px] text-[12px] opacity-68">{{ card.detail }}</div>
      </div>
    </div>
    <div class="mt-[18px] rounded-[22px] border border-[rgba(148,163,184,0.18)] bg-[rgba(255,255,255,0.08)] p-[18px]">
      <h3 class="m-0 mb-[12px]">快速开始</h3>
      <NCode code="pnpm dev\n# add your app in src/apps/registry.ts" language="bash" />
    </div>
  </div>
</template>
