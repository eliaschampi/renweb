<script lang="ts">
	import Folder from '@lucide/svelte/icons/folder';
	import House from '@lucide/svelte/icons/house';
	import LogOut from '@lucide/svelte/icons/log-out';
	import Mail from '@lucide/svelte/icons/mail';
	import Megaphone from '@lucide/svelte/icons/megaphone';
	import Settings from '@lucide/svelte/icons/settings';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import Store from '@lucide/svelte/icons/store';
	import Tag from '@lucide/svelte/icons/tag';
	import User from '@lucide/svelte/icons/user';
	import type { Snippet } from 'svelte';
	import {
		AppShell,
		Avatar,
		Button,
		Divider,
		Dropdown,
		DropdownItem,
		SidebarHeader,
		type IconSource,
		type NavItem
	} from '@renui/svelte';

	// The frame every page of the app shares: write it once, in the layout.
	const { page, children }: { page: string; children: Snippet } = $props();

	const link = (label: string, slug: string, icon: IconSource, badge?: number) => ({
		label,
		href: `./${slug}`,
		icon,
		badge,
		current: slug === page
	});

	const items = $derived<NavItem[]>([
		link('Overview', 'dashboard', House),
		link('Orders', 'orders', ShoppingBag, 3),
		link('Customer', 'customer', User),
		link('Inbox', 'inbox', Mail, 2),
		{
			label: 'Brand',
			icon: Megaphone,
			items: [
				link('Files', 'files', Folder),
				link('Label editor', 'editor', Tag),
				link('Shop', 'shop', Store)
			]
		},
		link('Settings', 'settings', Settings)
	]);
</script>

<AppShell {items}>
	{#snippet header()}
		<SidebarHeader name="Altura" description="Coffee roastery" />
	{/snippet}
	{#snippet actions()}
		<Dropdown placement="bottom-end">
			{#snippet trigger(props)}
				<Button {...props} variant="ghost" aria-label="Your account">
					<Avatar name="Ana Torres" size="sm" />
				</Button>
			{/snippet}
			<DropdownItem icon={Settings} href="./settings">Settings</DropdownItem>
			<Divider spacing="sm" />
			<DropdownItem icon={LogOut} href="./sign-in" color="danger">Sign out</DropdownItem>
		</Dropdown>
	{/snippet}

	{@render children()}
</AppShell>
