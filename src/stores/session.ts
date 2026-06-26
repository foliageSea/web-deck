import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSessionStore = defineStore('session', () => {
  const isStarted = ref(false)
  const displayName = ref('Guest')

  function start(name?: string) {
    displayName.value = name?.trim() || 'Guest'
    isStarted.value = true
  }

  function end() {
    isStarted.value = false
  }

  return {
    displayName,
    end,
    isStarted,
    start,
  }
})
