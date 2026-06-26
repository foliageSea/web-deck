<script setup lang="ts">
import { ref, watch } from 'vue'

const STORAGE_KEY = 'web-deck.notes'
const content = ref(window.localStorage.getItem(STORAGE_KEY) || '把你的 WebOS 想法写在这里。')

watch(content, (value) => {
  window.localStorage.setItem(STORAGE_KEY, value)
})
</script>

<template>
  <div class="flex h-full flex-col p-[18px]">
    <NInput
      v-model:value="content"
      class="min-h-0 flex-1"
      type="textarea"
      placeholder="输入内容..."
      :autosize="false"
    />
  </div>
</template>
