<script lang="ts">
	import { Select } from '@renui/svelte';

	const props = $props();

	const CITIES = ['Cusco', 'Lima', 'Arequipa', 'Trujillo'];

	let city = $state('Cusco');
</script>

<Select label="City" options={CITIES} {...props} bind:value={city} />
