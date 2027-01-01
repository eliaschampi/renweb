<script lang="ts">
	import House from '@lucide/svelte/icons/house';
	import LogOut from '@lucide/svelte/icons/log-out';
	import Plus from '@lucide/svelte/icons/plus';
	import {
		AppShell,
		Divider,
		Dropdown,
		DropdownItem,
		Heading,
		SidebarHeader,
		type NavItem
	} from '@renui/svelte';

	const SPACES = [
		{ name: 'Northwind', plan: 'Team plan' },
		{ name: 'Andes Studio', plan: 'Free plan' }
	];
	const ITEMS: NavItem[] = [{ label: 'Home', href: '?page=home', icon: House, current: true }];

	let space = $state(SPACES[0]);
</script>

<AppShell items={ITEMS}>
	{#snippet header()}
		<Dropdown>
			{#snippet trigger(props)}
				<SidebarHeader {...props} name={space.name} description={space.plan} />
			{/snippet}
			{#each SPACES as option (option.name)}
				<DropdownItem selected={option.name === space.name} onclick={() => (space = option)}>
					{option.name}<small>{option.plan}</small>
				</DropdownItem>
			{/each}
			<Divider spacing="sm" />
			<DropdownItem icon={Plus}>New space</DropdownItem>
			<DropdownItem icon={LogOut} color="danger">Sign out</DropdownItem>
		</Dropdown>
	{/snippet}

	<Heading level={1} title={space.name} description="Press the name over the links to change it." />
</AppShell>
