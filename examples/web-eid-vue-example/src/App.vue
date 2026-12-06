<!-- SPDX-FileCopyrightText: Estonian Information System Authority -->
<!-- SPDX-License-Identifier: MIT -->
<script setup lang="ts">
  import { RouterView } from 'vue-router'

  import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <AppHeader />
  <main class="container p-4">
    <RouterView />
  </main>
</template>
