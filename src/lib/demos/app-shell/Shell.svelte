<script lang="ts">
	import House from '@lucide/svelte/icons/house';
	import Inbox from '@lucide/svelte/icons/inbox';
	import Package from '@lucide/svelte/icons/package';
	import Tag from '@lucide/svelte/icons/tag';
	import Truck from '@lucide/svelte/icons/truck';
	import { AppShell, Card, Heading, Person, SidebarHeader, type NavItem } from '@renui/svelte';

	let page = $state('Home');

	const link = (label: string, icon: typeof House, badge?: number) => ({
		label,
		href: `?page=${label}`,
		icon,
		badge,
		current: label === page
	});

	const items = $derived<NavItem[]>([
		link('Home', House),
		link('Inbox', Inbox, 3),
		{
			label: 'Catalog',
			icon: Package,
			items: [link('Products', Tag), link('Deliveries', Truck)]
		}
	]);
</script>

<!-- With SvelteKit, take current from page.url and leave onnavigate out. -->
<AppShell
	{items}
	onnavigate={(event, { label }) => {
		event.preventDefault();
		page = label;
	}}
>
	{#snippet header()}
		<SidebarHeader name="Northwind" description="Cusco" />
	{/snippet}
	{#snippet actions()}
		<Person name="Ana Torres" size="sm" />
	{/snippet}

	<div class="ren-stack ren-stack--lg">
		<Heading level={1} title={page} description="Your page goes here, inside main." />
		<Card title="Press a link" description="On a phone, the button of the bar opens the menu." />
	</div>
</AppShell>
