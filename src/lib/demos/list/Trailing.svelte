<script lang="ts">
	import { Chip, List, ListItem } from '@renui/svelte';
</script>

<List>
	<ListItem title="Order 1024" description="Ana Torres">
		{#snippet trailing()}
			<Chip color="success">Paid</Chip>
		{/snippet}
	</ListItem>
	<ListItem title="Order 1025" description="Bruno Díaz">
		{#snippet trailing()}
			<Chip color="warning">Pending</Chip>
		{/snippet}
	</ListItem>
</List>
