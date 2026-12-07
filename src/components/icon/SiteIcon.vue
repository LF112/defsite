<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
		stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<template v-if="name === 'lock' || name === 'unlock'">
			<rect x="5" y="10" width="14" height="11" rx="2" />
			<path v-if="name === 'lock'" d="M8 10V7a4 4 0 1 1 8 0v3" />
			<path v-else d="M8 10V7a4 4 0 0 1 7.7-1.5" />
			<path d="M12 14v3" />
		</template>
		<path v-else-if="name === 'arrow'" d="M4 12h15m-6-6 6 6-6 6" />
		<path v-else-if="name === 'link'" d="m10 13 4-4m-6 7-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m2 6a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1" />
	</svg>
</template>
