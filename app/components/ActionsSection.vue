<template>
  <section class="container mx-auto py-12 flex flex-wrap items-center justify-center gap-4">
    <ButtonPrimary>Agendar horário</ButtonPrimary>
    <ButtonSecondary @click="goToServices">Ver serviços</ButtonSecondary>
  </section>
</template>

<script setup lang="ts">
function goToServices() {
  const el = document.querySelector('#servicos')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>


