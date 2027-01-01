<script lang="ts">
	import { NumberInput } from '@renui/svelte';

	const props = $props();
</script>

<NumberInput label="Bags" value={2} min={0} max={20} {...props} />
