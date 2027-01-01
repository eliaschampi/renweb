<script lang="ts">
	import Palette from '@lucide/svelte/icons/palette';
	import { Button, Divider, Dropdown, DropdownItem } from '@renui/svelte';
	import { BRANDS, brand } from '$lib/brand.svelte';
	import { colorScheme, themeChoices } from '$lib/color-scheme.svelte';
	import { currentLang } from '$lib/i18n';

	const LABEL = { en: 'Brand and theme', es: 'Marca y tema' };
	const lang = $derived(currentLang());
</script>

<Dropdown placement="bottom-end" size="sm">
	{#snippet trigger(props)}
		<Button
			{...props}
			variant="ghost"
			color="secondary"
			size="sm"
			icon={Palette}
			aria-label={LABEL[lang]}
			title={LABEL[lang]}
		/>
	{/snippet}
	{#each BRANDS as { value, label } (value)}
		<DropdownItem selected={brand.current === value} onclick={() => brand.set(value)}>
			{label[lang]}
		</DropdownItem>
	{/each}
	<Divider spacing="sm" />
	{#each themeChoices as { value, label, icon } (value)}
		<DropdownItem
			{icon}
			selected={colorScheme.preference === value}
			onclick={() => colorScheme.setPreference(value)}
		>
			{label[lang]}
		</DropdownItem>
	{/each}
</Dropdown>
