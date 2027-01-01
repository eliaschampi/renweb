<script lang="ts">
	import { DashboardChart } from '@renui/svelte';

	const props = $props();

	const data = [
		{ key: 'jan', label: 'Jan', value: 18 },
		{ key: 'feb', label: 'Feb', value: 25 },
		{ key: 'mar', label: 'Mar', value: 31 }
	];
</script>

<DashboardChart {data} aria-label="Monthly sales" {...props} />
