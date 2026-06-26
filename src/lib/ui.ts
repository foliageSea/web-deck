import type { useDialog, useMessage, useNotification } from 'naive-ui'

interface UiApi {
  dialog: ReturnType<typeof useDialog>
  message: ReturnType<typeof useMessage>
  notification: ReturnType<typeof useNotification>
}

let uiApi: UiApi | null = null

export function getUiApi() {
  if (!uiApi) {
    throw new Error('UI API is not ready.')
  }

  return uiApi
}

export function setUiApi(api: UiApi) {
  uiApi = api
}
