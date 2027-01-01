<script lang="ts">
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import { Card } from '@renui/svelte';

	const props = $props();
</script>

<Card title="Sales" description="This month" icon={TrendingUp} {...props}>
	<p>Revenue grew compared with last month.</p>
</Card>
