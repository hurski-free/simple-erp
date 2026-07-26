import type { App } from 'vue'

import { createPinia } from 'pinia'
import { useUserStore } from './user.store'

const stores = createPinia()

export default function prepareStore(app: App) {
  app.use(stores)

  useUserStore()
}