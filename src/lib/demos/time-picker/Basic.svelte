<script lang="ts">
	import { TimePicker } from '@renui/svelte';

	let time = $state('09:07');
</script>

<TimePicker bind:value={time} label="Start time" />
