<template>
	<section id="servicos" class="relative isolate overflow-hidden bg-white text-neutral-900">
		<div class="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_100%_0%,rgba(212,175,55,0.08)_0%,rgba(255,255,255,0)_60%)]" />
		<div class="container mx-auto py-16 sm:py-24">
			<header class="text-center max-w-2xl mx-auto">
				<h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
					Nossos Serviços
					<span class="block mx-auto after:block after:mx-auto after:mt-3 after:h-1 after:w-16 after:rounded after:bg-gradient-to-r after:from-gold-400 after:to-gold-600"></span>
				</h2>
				<p class="mt-3 text-neutral-600">Qualidade, técnica e estilo para realçar o seu visual.</p>
			</header>

			<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				<div
					v-for="service in services"
					:key="service.slug"
					class="group relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-black/10 hover:border-gold-500/60"
					@click="openDetails(service)"
				>
					<div class="flex items-start justify-between">
						<h3 class="text-lg font-semibold group-hover:text-gold-700">{{ service.name }}</h3>
						<span class="inline-flex items-center gap-1 rounded-full bg-gold-50 px-2 py-0.5 text-xs font-semibold text-gold-700 ring-1 ring-inset ring-gold-200">{{ service.time }}</span>
					</div>
					<p class="mt-2 text-sm text-neutral-600">{{ service.description }}</p>
					<div class="mt-4 flex items-center justify-between">
						<span class="text-2xl font-extrabold group-hover:text-gold-700">{{ service.price }}</span>
						<span class="text-sm text-gold-700 group-hover:underline cursor-pointer">Saiba mais</span>
					</div>
				</div>
			</div>

			<ServiceDetailsModal :open="isOpen" :service="selected" @close="closeDetails" />
		</div>
	</section>
</template>

<script setup lang="ts">
import ServiceDetailsModal from './ServiceDetailsModal.vue'

const services = [
	{ slug: 'corte-degrade', name: 'Corte Degradê', price: 'R$ 45', time: '40 min', description: 'Acabamento preciso com transições suaves para um visual moderno.' },
	{ slug: 'corte-social', name: 'Corte Social', price: 'R$ 40', time: '30 min', description: 'Clássico e elegante para o dia a dia, com acabamento impecável.' },
	{ slug: 'barba-completa', name: 'Barba Completa', price: 'R$ 35', time: '25 min', description: 'Modelagem, aparo e hidratação para uma barba alinhada.' },
	{ slug: 'design-sobrancelha', name: 'Design de Sobrancelha', price: 'R$ 25', time: '15 min', description: 'Simetria e limpeza para valorizar seu olhar.' },
	{ slug: 'corte-maquina', name: 'Corte Máquina', price: 'R$ 30', time: '20 min', description: 'Prático e uniforme, ideal para manutenção rápida.' },
	{ slug: 'pigmentacao-capilar', name: 'Pigmentação Capilar', price: 'R$ 60', time: '45 min', description: 'Correção de falhas e definição com acabamento natural.' }
]

import { ref } from 'vue'
const isOpen = ref(false)
const selected = ref<any>(null)

function openDetails(service: any) {
	selected.value = service
	isOpen.value = true
    window.dispatchEvent(new CustomEvent('service-modal-open', { detail: true }))
}

function closeDetails() {
	isOpen.value = false
	selected.value = null
    window.dispatchEvent(new CustomEvent('service-modal-open', { detail: false }))
}
</script>


