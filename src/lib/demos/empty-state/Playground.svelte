<script lang="ts">
	import { EmptyState } from '@renui/svelte';

	const props = $props();
</script>

<EmptyState title="No orders yet" description="New orders appear here." {...props} />
