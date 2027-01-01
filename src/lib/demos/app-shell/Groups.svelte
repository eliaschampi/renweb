<script lang="ts">
	import Boxes from '@lucide/svelte/icons/boxes';
	import ChartLine from '@lucide/svelte/icons/chart-line';
	import House from '@lucide/svelte/icons/house';
	import Package from '@lucide/svelte/icons/package';
	import Tag from '@lucide/svelte/icons/tag';
	import { AppShell, Heading, Switch, type NavItem } from '@renui/svelte';

	let rail = $state(true);

	const ITEMS: NavItem[] = [
		{ label: 'Home', href: '?page=home', icon: House },
		{ label: 'Reports', href: '?page=reports', icon: ChartLine, badge: 'New' },
		{
			label: 'Catalog',
			icon: Package,
			items: [
				{ label: 'Products', href: '?page=products', icon: Tag, current: true },
				{ label: 'Categories', href: '?page=categories', icon: Boxes }
			]
		}
	];
</script>

<AppShell items={ITEMS} bind:rail aria-label="Main">
	<div class="ren-stack ren-stack--lg">
		<Heading level={1} title="Products" description="Press Catalog in the rail to see its pages." />
		<Switch bind:checked={rail} label="Navigation as a rail" />
	</div>
</AppShell>
