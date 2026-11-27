<script lang="ts">
	import { TimePicker } from '@renui/svelte';

	let time = $state('09:30');
</script>

<TimePicker bind:value={time} label="Start time" />
