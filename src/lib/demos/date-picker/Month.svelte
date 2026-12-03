<script lang="ts">
	import { DatePicker } from '@renui/svelte';

	let month = $state('2026-12');
</script>

<DatePicker type="month" bind:value={month} label="Billing month" />
