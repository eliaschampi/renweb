<script lang="ts">
	import { DatePicker } from '@renui/svelte';

	let visit = $state('');
	const weekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());
</script>

<DatePicker
	bind:value={visit}
	label="Visit"
	min="2026-12-01"
	max="2027-01-31"
	isDateDisabled={weekend}
	hint="Weekdays in December and January."
/>
