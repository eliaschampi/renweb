<script lang="ts">
	import { Calendar } from '@renui/svelte';

	let start = $state('2026-12-07');
	let end = $state('2026-12-11');
</script>

<Calendar range bind:start bind:end color="secondary" aria-label="Campaign dates" />
