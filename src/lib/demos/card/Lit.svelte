<script lang="ts">
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import { Button, Card } from '@renui/svelte';
</script>

<Card
	lit
	color="secondary"
	eyebrow="Overview"
	title="Sales"
	description="This month"
	level={2}
	icon={TrendingUp}
>
	{#snippet actions()}
		<Button variant="flat" size="sm">Export</Button>
	{/snippet}
	<p>Revenue grew compared with last month.</p>
</Card>
