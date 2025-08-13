<template>
  <div class="min-h-dvh bg-background text-foreground">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <FloatingActions />
  </div>
</template>

<script setup lang="ts">
import FloatingActions from './components/FloatingActions.vue'
</script>
