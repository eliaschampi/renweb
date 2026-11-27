<script lang="ts">
	import { Calendar } from '@renui/svelte';

	let day = $state('2026-12-15');
</script>

<Calendar bind:value={day} aria-label="Delivery day" />
