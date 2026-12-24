<script lang="ts">
	import { Button, List, ListHeader, ListItem } from '@renui/svelte';
</script>

<List>
	<ListHeader title="Orders">
		{#snippet actions()}
			<Button variant="ghost" size="sm">View all</Button>
		{/snippet}
	</ListHeader>
	<ListItem title="Order 1024" description="Ana Torres" />
	<ListItem title="Order 1025" description="Bruno Díaz" />
</List>
