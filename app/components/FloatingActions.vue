<template>
    <div
        v-show="isVisible && !modalOpen"
		class="fixed inset-x-0 bottom-4 z-40 flex justify-center pointer-events-none"
	>
		<div
			class="pointer-events-auto rounded-full border border-gold-500/40 bg-black/60 backdrop-blur px-3 py-3 shadow-lg flex items-center gap-3"
		>
			<ButtonPrimary @click="onBookClick">Agendar horário</ButtonPrimary>
			<ButtonSecondary @click="goToServices">Ver serviços</ButtonSecondary>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isVisible = ref(false)
const modalOpen = ref(false)

function handleScroll() {
	isVisible.value = typeof window !== 'undefined' && window.scrollY > 200
}

function goToServices() {
	const el = document.querySelector('#servicos')
	if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onBookClick() {
	// Espaço para integrar com fluxo de agendamento futuramente
	const top = 0
	window.scrollTo({ top, behavior: 'smooth' })
}

onMounted(() => {
	window.addEventListener('scroll', handleScroll, { passive: true } as AddEventListenerOptions)
	handleScroll()
    window.addEventListener('service-modal-open', (e: Event) => {
        const custom = e as CustomEvent
        modalOpen.value = Boolean(custom.detail)
    })
})

onBeforeUnmount(() => {
	window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('service-modal-open', () => {})
})
</script>


