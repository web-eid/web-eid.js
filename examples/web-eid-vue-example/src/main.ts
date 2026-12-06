// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import { createApp } from 'vue'

import App from './App.vue'
import { router } from './router'
import initServerMock from './mocks/server-mock-setup'

async function bootstrap() {
  await initServerMock()

  createApp(App)
    .use(router)
    .mount('#app')
}

bootstrap().catch(console.error)
