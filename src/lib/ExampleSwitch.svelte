<script lang="ts">
	import { currentLang, link } from '$lib/i18n';
	import { EXAMPLES, navItemFor, slugOf } from '$lib/navigation';

	const { current }: { current: string } = $props();

	const lang = $derived(currentLang());
	const reveal = (chosen: boolean) => (node: HTMLElement) => {
		if (chosen) node.scrollIntoView({ block: 'nearest', inline: 'center' });
	};
</script>

<nav class="ren-scrollbar" aria-label={navItemFor('/examples')?.label[lang]}>
	{#each EXAMPLES as { path, label } (path)}
		{const chosen = $derived(slugOf(path) === current)}
		<a
			href={link(path)}
			aria-current={chosen ? 'page' : undefined}
			data-sveltekit-noscroll
			{@attach reveal(chosen)}>{label[lang]}</a
		>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		gap: var(--ren-space-2xs);
		margin-inline: calc(var(--ren-space-sm) * -1);
		overflow-x: auto;
		scrollbar-width: none;
	}

	a {
		flex-shrink: 0;
		padding: var(--ren-space-xs) var(--ren-space-sm);
		border-radius: var(--ren-radius-control);
		color: var(--ren-color-text-muted);
		font-weight: var(--ren-font-weight-medium);
		text-decoration: none;
	}

	a:hover {
		background: var(--ren-color-hover);
		color: var(--ren-color-text);
	}

	a[aria-current] {
		background: var(--ren-color-primary-bg);
		color: var(--ren-color-text);
	}
</style>
