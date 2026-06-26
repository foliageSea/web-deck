<script setup lang="ts">
import { ref } from 'vue'

const url = ref('https://vite.dev')
const currentUrl = ref(url.value)

function open() {
  currentUrl.value = url.value.trim() || 'about:blank'
}
</script>

<template>
  <div class="flex h-full flex-col">
    <form class="flex gap-[8px] border-b border-[rgba(148,163,184,0.18)] p-[12px]" @submit.prevent="open">
      <NInput v-model:value="url" placeholder="https://example.com" />
      <NButton attr-type="submit" type="primary">打开</NButton>
    </form>
    <iframe class="min-h-0 flex-1 border-0 bg-white" :src="currentUrl" title="Browser" />
  </div>
</template>
