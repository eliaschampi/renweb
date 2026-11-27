<script lang="ts">
	import { TimePicker } from '@renui/svelte';

	let slot = $state('');
</script>

<TimePicker
	bind:value={slot}
	label="Appointment"
	interval={15}
	min="08:00"
	max="12:00"
	hint="Mornings, every 15 minutes."
/>
