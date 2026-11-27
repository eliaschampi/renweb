<script lang="ts">
	import { DatePicker } from '@renui/svelte';

	let start = $state('2026-12-21');
	let end = $state('2026-12-24');
</script>

<DatePicker range bind:start bind:end name="stay" label="Stay" />
