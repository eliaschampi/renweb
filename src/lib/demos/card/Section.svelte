<script lang="ts">
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import { Button, Card, Fact } from '@renui/svelte';
</script>

<Card title="This month" description="Compared with the last one" icon={TrendingUp}>
	{#snippet actions()}
		<Button variant="flat" size="sm">Export</Button>
	{/snippet}

	<Fact label="Orders" value="128" />
</Card>
