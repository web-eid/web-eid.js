// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import { createRouter, createWebHistory } from 'vue-router'

import { useAuth } from './composables/useAuth'
import SignPage from './pages/SignPage.vue'
import WelcomePage from './pages/WelcomePage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: WelcomePage,
    },
    {
      path: '/sign',
      name: 'sign',
      component: SignPage,
      beforeEnter: async () => (
        await useAuth().checkAuthState()
          ? true
          : { name: 'home' }
      ),
    },
  ],
})
