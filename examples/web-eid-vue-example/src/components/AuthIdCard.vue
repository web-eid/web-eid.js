<!-- SPDX-FileCopyrightText: Estonian Information System Authority -->
<!-- SPDX-License-Identifier: MIT -->
<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

  import { useAuth } from '../composables/useAuth'
  import { authenticationErrorMessage } from '../utils/webEidUtils'

  const router = useRouter()
  const { authenticate } = useAuth()

  const alert = ref<string>()
  const loading = ref(false)

  async function login() {
    alert.value = undefined
    loading.value = true

    try {
      await authenticate()
      await router.push({ name: 'sign' })
    } catch (error) {
      console.error(error)
      alert.value = authenticationErrorMessage(error)
    } finally {
      loading.value = false
    }
  }
</script>

<template>
  <button
    type="submit"
    class="btn btn-primary"
    :disabled="loading"
    @click="login"
  >
    Login
  </button>

  <div v-if="alert" class="alert alert-danger my-4" role="alert">
    {{ alert }}
  </div>
</template>
