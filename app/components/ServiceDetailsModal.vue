<template>
	<div v-if="open" class="fixed inset-0 z-50">
		<div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="$emit('close')" />
		<div class="absolute inset-x-4 bottom-8 sm:inset-0 sm:m-auto sm:h-max sm:w-full sm:max-w-lg">
			<div class="rounded-2xl border border-gold-500/40 bg-background text-foreground shadow-xl">
				<header class="flex items-start justify-between p-5 border-b border-border/60">
					<h3 class="text-lg font-bold">{{ service?.name }}</h3>
					<button class="text-muted-foreground hover:text-foreground" @click="$emit('close')">✕</button>
				</header>
				<div class="p-5 space-y-3">
					<p class="text-sm text-muted-foreground">{{ service?.description }}</p>
					<div class="flex items-center justify-between pt-2">
						<span class="inline-flex items-center gap-2 rounded-full bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-400 ring-1 ring-inset ring-gold-500/30">{{ service?.time }}</span>
						<span class="text-xl font-extrabold">{{ service?.price }}</span>
					</div>
				</div>
				<footer class="p-5 border-t border-border/60 flex justify-end gap-3">
					<ButtonSecondary @click="$emit('close')">Fechar</ButtonSecondary>
					<ButtonPrimary>Agendar agora</ButtonPrimary>
				</footer>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
type Service = {
	slug: string
	name: string
	price: string
	time: string
	description: string
}

defineProps<{ open: boolean; service: Service | null }>()
defineEmits<{ (e: 'close'): void }>()
</script>


