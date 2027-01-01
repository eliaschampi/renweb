<script lang="ts">
	import { Dropdown, DropdownItem } from '@renui/svelte';

	const props = $props();
</script>

<Dropdown {...props}>
	{#snippet triggerContent()}
		<span>Actions</span>
	{/snippet}
	{#snippet content()}
		<DropdownItem>Edit</DropdownItem>
		<DropdownItem color="danger">Delete</DropdownItem>
	{/snippet}
</Dropdown>
