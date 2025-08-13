<template>
  <section class="relative isolate overflow-hidden">
    <div class="relative">
      <div class="absolute inset-0 -z-10 bg-gradient-to-br from-black via-brown-900 to-black" />
      <div class="absolute inset-0 -z-10 opacity-70 bg-[radial-gradient(40%_40%_at_20%_10%,_rgba(212,175,55,0.45)_0%,_rgba(0,0,0,0)_60%),radial-gradient(35%_35%_at_85%_30%,_rgba(212,175,55,0.35)_0%,_rgba(0,0,0,0)_60%)]" />
      <div class="container mx-auto py-20 sm:py-28">
        <div class="grid items-center gap-12 md:grid-cols-2">
				<div class="text-left">
					<span class="inline-flex items-center gap-2 rounded-full border border-gold-500/60 bg-gold-500/10 px-3 py-1 text-xs tracking-wide text-gold-300 shadow-[0_0_24px_rgba(212,175,55,0.25)]">Barbearia 💈</span>
					<h1 class="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.1] text-foreground">Estilo clássico, corte impecável</h1>
					<p class="mt-4 max-w-prose text-base sm:text-lg text-muted-foreground">
						🕰️ Há mais de <span class="text-gold-400 font-semibold">20 anos</span> entregando cortes e cuidados masculinos com precisão,
						combinando técnicas clássicas e tendências modernas para um resultado impecável.
					</p>
					<p class="mt-3 max-w-prose text-base sm:text-lg text-muted-foreground">
						Nossa missão é elevar sua autoestima com um atendimento atencioso, 🛋️ ambiente confortável, 🧼 higiene de excelência e ✨ atenção aos detalhes —
						para que cada visita seja uma experiência premium do início ao fim.
					</p>
					<div class="mt-8 flex flex-wrap gap-4">
						<ButtonPrimary @click="onBookClick">Agendar horário</ButtonPrimary>
						<ButtonSecondary @click="goToServices">Ver serviços</ButtonSecondary>
					</div>
				</div>
          <div class="md:justify-self-end w-full">
			<div class="relative w-full h-64 sm:h-80 md:h-[28rem] rounded-2xl overflow-hidden border border-gold-500/40 shadow-2xl shadow-black/40">
				<img src="/imagens/foto barbeiro.png" alt="Barbeiro cortando o cabelo de um cliente" class="w-full h-full object-cover" />
			</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const fallbackSources = [
	'/imagens/foto%20barbeiro.png',
	'/imagens/foto%20barbeiro.jpg',
	'/images/foto%20barbeiro.png',
	'/images/foto%20barbeiro.jpg'
]

const imgSrc = ref<string>(fallbackSources[0] ?? '/images/foto%20barbeiro.png')

function onImgError() {
	const currentIndex = fallbackSources.indexOf(imgSrc.value)
	const nextIndex = currentIndex + 1
	const next = fallbackSources[nextIndex]
	if (typeof next === 'string') {
		imgSrc.value = next
	}
}

function goToServices() {
	const el = document.querySelector('#servicos')
	if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onBookClick() {
	window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>


