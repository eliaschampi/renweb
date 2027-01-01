<script lang="ts">
	import { Calendar } from '@renui/svelte';

	let day = $state('2026-12-15');

	// Sundays are closed. A date without time is read in UTC.
	const closed = (date: string) => new Date(date).getUTCDay() === 0;
</script>

<Calendar
	bind:value={day}
	min="2026-12-08"
	max="2026-12-31"
	isDateDisabled={closed}
	weekStart={1}
	color="success"
	aria-label="Delivery day"
/>
