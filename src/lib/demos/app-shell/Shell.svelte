<script lang="ts">
	import House from '@lucide/svelte/icons/house';
	import Package from '@lucide/svelte/icons/package';
	import Tag from '@lucide/svelte/icons/tag';
	import { AppShell, SidebarHeader, type NavItem } from '@renui/svelte';

	const ITEMS: NavItem[] = [
		{ label: 'Home', href: '/', icon: House, current: true },
		{
			label: 'Catalog',
			icon: Package,
			items: [{ label: 'Products', href: '/products', icon: Tag }]
		}
	];
</script>

<AppShell items={ITEMS} title="Home">
	{#snippet header()}
		<SidebarHeader name="Northwind" description="Ana Torres" />
	{/snippet}

	<p>Your pages go here.</p>
</AppShell>
