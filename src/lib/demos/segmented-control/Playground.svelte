<script lang="ts">
	import { SegmentedControl } from '@renui/svelte';

	const props = $props();

	const VIEWS = [
		{ value: 'day', label: 'Day' },
		{ value: 'week', label: 'Week' },
		{ value: 'month', label: 'Month' }
	];

	let view = $state<string | number>('week');
</script>

<SegmentedControl options={VIEWS} aria-label="View" {...props} bind:value={view} />
