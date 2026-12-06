<!-- SPDX-FileCopyrightText: Estonian Information System Authority -->
<!-- SPDX-License-Identifier: MIT -->
<script setup lang="ts">
  import { ref } from 'vue'

  import { useAuth } from '../composables/useAuth'
  import { useSign } from '../composables/useSign'
  import { signingErrorMessage } from '../utils/webEidUtils'

  enum SigningStep {
    Initial,
    Signing,
    Success,
  }

  const documentId = '123'
  const alert = ref<string>()
  const step = ref(SigningStep.Initial)

  const { user } = useAuth()
  const { signDocument } = useSign()

  async function sign() {
    step.value = SigningStep.Signing
    alert.value = undefined

    try {
      await signDocument(documentId)
      step.value = SigningStep.Success
    } catch (error) {
      step.value = SigningStep.Initial
      alert.value = signingErrorMessage(error)
      throw error
    }
  }
</script>

<template>
  <h2 class="adding-signature">Digital signing demo</h2>
  <p class="welcome-line">Welcome, {{ user?.sub }}!</p>

  <template v-if="step === SigningStep.Initial || step === SigningStep.Signing">
    <p>
      You can sign the example document by clicking <i>Sign document</i> below.
    </p>

    <div class="text-center">
      <button
        id="webeid-sign-button"
        class="btn btn-primary"
        :disabled="step === SigningStep.Signing"
        @click="sign"
      >
        Sign document
      </button>
    </div>
  </template>
  <div
    v-else-if="step === SigningStep.Success"
    class="alert alert-success"
    role="alert"
  >
    Document signed successfully!
  </div>

  <div v-if="alert" class="alert alert-danger mt-4" role="alert">
    {{ alert }}
  </div>
</template>
