<script setup lang="ts">
import { useDialog, useMessage, useNotification } from 'naive-ui'
import { setUiApi } from '@/lib/ui'

setUiApi({
  dialog: useDialog(),
  message: useMessage(),
  notification: useNotification(),
})
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
