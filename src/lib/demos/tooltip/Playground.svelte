<script lang="ts">
	import { Button, Tooltip } from '@renui/svelte';

	const props = $props();
</script>

<Tooltip text="Only paid orders" {...props}>
	<Button variant="border">Send</Button>
</Tooltip>
