<script lang="ts">
	import Coins from '@lucide/svelte/icons/coins';
	import { StatCard } from '@renui/svelte';

	const props = $props();
</script>

<StatCard title="Sales" value="$4,210" description="This month" icon={Coins} {...props} />
