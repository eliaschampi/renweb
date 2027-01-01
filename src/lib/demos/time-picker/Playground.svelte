<script lang="ts">
	import { TimePicker } from '@renui/svelte';

	const props = $props();
</script>

<TimePicker label="Opens at" value="08:00" {...props} />
