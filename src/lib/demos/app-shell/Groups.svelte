<script lang="ts">
	import House from '@lucide/svelte/icons/house';
	import Inbox from '@lucide/svelte/icons/inbox';
	import Package from '@lucide/svelte/icons/package';
	import Tag from '@lucide/svelte/icons/tag';
	import { AppShell, type NavItem } from '@renui/svelte';

	let rail = $state(false);

	const ITEMS: NavItem[] = [
		{ label: 'Home', href: '/', icon: House },
		{ label: 'Inbox', href: '/inbox', icon: Inbox, badge: 3 },
		{
			label: 'Catalog',
			icon: Package,
			items: [
				{ label: 'Products', href: '/products', icon: Tag, current: true },
				{ label: 'Categories', href: '/categories', icon: Package }
			]
		}
	];
</script>

<AppShell items={ITEMS} bind:rail title="Products">
	<p>Your pages go here.</p>
</AppShell>
