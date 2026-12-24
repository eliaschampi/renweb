<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import Users from '@lucide/svelte/icons/users';
	import { Button, Heading } from '@renui/svelte';
</script>

<Heading level={1} title="Customers" description="Everyone who has bought from you" icon={Users}>
	{#snippet actions()}
		<Button variant="border">Export</Button>
		<Button variant="filled" icon={Plus}>New customer</Button>
	{/snippet}
</Heading>
