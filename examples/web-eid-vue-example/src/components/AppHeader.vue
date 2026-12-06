<!-- SPDX-FileCopyrightText: Estonian Information System Authority -->
<!-- SPDX-License-Identifier: MIT -->
<script setup lang="ts">
  import { useRouter } from 'vue-router'

  import { useAuth } from '../composables/useAuth'
  import { useLanguage } from '../composables/useLanguage'

  const router = useRouter()
  const { isLoggedIn, logout } = useAuth()
  const { language, languages } = useLanguage()

  async function onLogout() {
    try {
      await logout()
      await router.push({ name: 'home' })
    } catch (error) {
      window.alert(error instanceof Error ? error.message : String(error))
    }
  }
</script>

<template>
  <header class="container">
    <nav class="navbar px-3 navbar-expand-lg navbar-light bg-light d-flex flex-nowrap overflow-hidden justify-content-between">
      <RouterLink to="/" aria-label="Homepage">
        <img class="logo" alt="eID logo" src="/site_logo.png">
      </RouterLink>

      <div class="actions">
        <div class="language">
          <label for="language">Web eID language:</label>
          <select
            id="language"
            v-model="language"
            class="form-select"
            name="language"
          >
            <option
              v-for="lang in languages"
              :key="lang.code"
              :value="lang.code"
            >
              {{ lang.label }}
            </option>
          </select>
        </div>

        <template v-if="isLoggedIn">
          <div class="vr mx-1"></div>
          <button type="button" class="btn btn-primary" @click="onLogout">
            Logout
          </button>
        </template>
      </div>
    </nav>
  </header>
</template>

<style scoped>
  .actions {
    display: flex;
    gap: 1rem;
    margin-left: 1rem;
  }

  .language {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .language label {
    flex: 0 0 auto;
  }

  .language select {
    width: auto;
  }

  @media screen and (max-width: 599px) {
    .language label {
      display: none;
    }
  }

  @media screen and (max-width: 449px) {
    .logo {
      width: 2rem;
    }
  }
</style>
