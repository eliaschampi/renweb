<script lang="ts">
	import { Tabs } from '@renui/svelte';

	const props = $props();

	const tabs = [
		{ value: 'orders', label: 'Orders' },
		{ value: 'notes', label: 'Notes' },
		{ value: 'files', label: 'Files', disabled: true }
	];
</script>

<Tabs {tabs} aria-label="Customer" {...props} />
