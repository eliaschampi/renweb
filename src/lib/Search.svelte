<script lang="ts">
	import SearchIcon from '@lucide/svelte/icons/search';
	import { Button, Dialog, EmptyState, Input, List, ListItem } from '@renui/svelte';
	import { goto } from '$app/navigation';
	import { currentLang, link, type Lang } from '$lib/i18n';
	import { NAV_ITEMS, type NavItem } from '$lib/navigation';

	const COPY = {
		en: {
			open: 'Search',
			title: 'Search the docs',
			placeholder: 'Button, menu, table…',
			empty: 'Nothing found',
			emptyText: 'Try another word, such as menu or table.'
		},
		es: {
			open: 'Buscar',
			title: 'Buscar en la documentación',
			placeholder: 'Button, menú, tabla…',
			empty: 'Sin resultados',
			emptyText: 'Prueba otra palabra, como menú o tabla.'
		}
	} as const;

	const lang = $derived(currentLang());
	const t = $derived(COPY[lang]);

	let open = $state(false);
	let query = $state('');

	/** Sin mayúsculas ni tildes: «menu» encuentra «menú». */
	const plain = (text: string): string =>
		text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

	// Lo que se llama así va antes que lo que solo lo menciona.
	function search(words: string, target: Lang): readonly NavItem[] {
		const named = NAV_ITEMS.filter(({ label }) => plain(label[target]).includes(words));
		const mentioned = NAV_ITEMS.filter(
			(item) => !named.includes(item) && plain(item.description[target]).includes(words)
		);
		return [...named, ...mentioned];
	}
	const results = $derived(search(plain(query.trim()), lang));

	function shortcut(event: KeyboardEvent): void {
		if (event.key !== 'k' || !(event.metaKey || event.ctrlKey)) return;
		event.preventDefault();
		open = true;
	}

	function close(): void {
		open = false;
		query = '';
	}
</script>

<svelte:window onkeydown={shortcut} />

<Button
	variant="ghost"
	color="secondary"
	size="sm"
	icon={SearchIcon}
	aria-label={t.title}
	aria-keyshortcuts="Meta+K Control+K"
	onclick={() => (open = true)}
>
	<span class="open">{t.open}</span>
</Button>

<Dialog bind:open title={t.title} onclose={close}>
	<form
		class="ren-stack ren-stack--md"
		onsubmit={(event) => {
			event.preventDefault();
			if (!results.length) return;
			goto(link(results[0].path));
			close();
		}}
	>
		<Input
			bind:value={query}
			type="search"
			icon={SearchIcon}
			placeholder={t.placeholder}
			aria-label={t.title}
			autocomplete="off"
			clearable
		/>
		<div class="results ren-scrollbar">
			{#if results.length}
				<List>
					{#each results as item (item.path)}
						<ListItem
							title={item.label[lang]}
							description={item.description[lang]}
							href={link(item.path)}
							onclick={close}
						/>
					{/each}
				</List>
			{:else}
				<EmptyState icon={SearchIcon} title={t.empty} description={t.emptyText} />
			{/if}
		</div>
	</form>
</Dialog>

<style>
	.results {
		block-size: 24rem;
		max-block-size: 50dvh;
		overflow-y: auto;
	}

	@media (width <= 48rem) {
		.open {
			display: none;
		}
	}
</style>
