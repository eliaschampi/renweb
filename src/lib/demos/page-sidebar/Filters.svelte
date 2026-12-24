<script lang="ts">
	import { Button, Fieldset, Input, PageSidebar, Select } from '@renui/svelte';

	let filtersOpen = $state(false);
	let query = $state('');
	let status = $state<string | null>(null);

	const STATUS = [
		{ value: 'paid', label: 'Paid' },
		{ value: 'pending', label: 'Pending' }
	];
</script>

<PageSidebar bind:open={filtersOpen} title="Filters">
	{#snippet sidebar()}
		<Fieldset legend="Status">
			<Select label="Status" bind:value={status} options={STATUS} />
			<Button variant="border" onclick={() => (filtersOpen = false)}>Apply filters</Button>
		</Fieldset>
	{/snippet}

	<Input label="Search customers" placeholder="Search customers" bind:value={query} />
</PageSidebar>
