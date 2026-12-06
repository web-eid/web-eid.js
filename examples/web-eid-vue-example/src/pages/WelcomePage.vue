<!-- SPDX-FileCopyrightText: Estonian Information System Authority -->
<!-- SPDX-License-Identifier: MIT -->
<script setup lang="ts">
  import { onMounted } from 'vue'

  import AuthIdCard from '../components/AuthIdCard.vue'
  import { useAuth } from '../composables/useAuth'

  const { webEidStatus, isLoggedIn, user, fetchWebEidStatus, fetchUserInfo } = useAuth()

  onMounted(async () => {
    try {
      await fetchWebEidStatus()
      await fetchUserInfo()
    } catch {
      // A 401 response means the visitor can proceed with authentication.
    }
  })
</script>

<template>
  <h2>Web eID: electronic ID smart cards on the Web</h2>
  <p>
    The Web eID project enables usage of European Union electronic identity (eID) smart cards for
    secure authentication and digital signing of documents on the web using public-key cryptography.
  </p>
  <p>
    Please get in touch by email at <a href="mailto:help@ria.ee">help@ria.ee</a> in case you need support with adding Web eID to your project
    or want to add support for a new eID card to Web eID.
  </p>

  <p>This page serves as an example of how Web eID can be integrated with a Vue project.</p>

  <p v-if="webEidStatus">Web eID status: {{ webEidStatus }}</p>
  <hr>

  <h3>Authentication demo</h3>
  <template v-if="isLoggedIn">
    <p>You are logged in as {{ user?.sub }}.</p>
    <p>
      You can <RouterLink to="/sign">try signing a document</RouterLink>.
    </p>
  </template>
  <AuthIdCard v-else />
</template>
