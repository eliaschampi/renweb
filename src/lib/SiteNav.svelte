<script lang="ts">
	import type { Snippet } from 'svelte';
	import { currentLang, link, sitePath } from '$lib/i18n';
	import { DOCS_MENU } from '$lib/navigation';

	interface Props {
		/** En una pantalla ancha es una columna de la página; en otra, un panel que abre la barra. */
		docked: boolean;
		/** Los enlaces de la barra, que en una pantalla estrecha viven aquí. */
		sections: Snippet;
	}

	const { docked, sections }: Props = $props();

	const LABEL = { en: 'Documentation', es: 'Documentación' };

	const lang = $derived(currentLang());
	const path = $derived(sitePath());

	/** Seguir un enlace cierra el panel del que salió. */
	function leave(event: MouseEvent & { currentTarget: HTMLElement }): void {
		if ((event.target as Element).closest('a')) event.currentTarget.hidePopover();
	}

	/** La página actual queda a la vista en un menú más largo que la pantalla. */
	const reveal = (current: boolean) => (node: HTMLElement) => {
		if (current) node.scrollIntoView({ block: 'nearest' });
	};
</script>

<!-- Enter sobre un enlace también llega aquí como clic. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<nav
	id="site-nav"
	popover="auto"
	class={['ren-scrollbar', docked && 'docked']}
	aria-label={LABEL[lang]}
	onclick={leave}
>
	<div class="sections">{@render sections()}</div>
	{#each DOCS_MENU as group (group.id)}
		<p id={`nav-${group.id}`}>{group.label[lang]}</p>
		<ul aria-labelledby={`nav-${group.id}`}>
			{#each group.items as item (item.path)}
				{const current = $derived(item.path === path)}
				<li>
					<a
						href={link(item.path)}
						aria-current={current ? 'page' : undefined}
						{@attach reveal(current)}
					>
						{item.label[lang]}
					</a>
				</li>
			{/each}
		</ul>
	{/each}
</nav>

<style>
	nav {
		position: fixed;
		inset: 0 auto 0 0;
		inline-size: min(19rem, 85vw);
		block-size: 100dvh;
		max-block-size: none;
		padding: var(--ren-space-lg) var(--ren-space-md);
		overflow-y: auto;
		overscroll-behavior: contain;
		background: var(--ren-color-surface-raised);
		border: 0;
		box-shadow: var(--ren-shadow-lg);
		color: var(--ren-color-text);
	}

	nav::backdrop {
		background: var(--ren-color-overlay);
	}

	p {
		padding: var(--ren-space-lg) var(--ren-space-sm) var(--ren-space-2xs);
		font-size: var(--ren-font-size-sm);
		font-weight: var(--ren-font-weight-semibold);
	}

	ul {
		list-style: none;
	}

	nav :global(a) {
		display: block;
		padding: var(--ren-space-2xs) var(--ren-space-sm);
		border-radius: var(--ren-radius-control);
		color: var(--ren-color-text-muted);
		line-height: var(--ren-line-height-normal, 1.5);
		text-decoration: none;
	}

	nav :global(a:hover) {
		background: var(--ren-color-hover);
		color: var(--ren-color-text);
	}

	a[aria-current] {
		background: var(--ren-color-primary-bg);
		color: var(--ren-color-text);
		font-weight: var(--ren-font-weight-medium);
	}

	@media (pointer: coarse) {
		nav :global(a) {
			padding-block: var(--ren-space-xs);
		}
	}

	@media (width > 64rem) {
		.docked:not(:popover-open) {
			position: sticky;
			inset: var(--ren-sticky-top) auto auto;
			display: block;
			inline-size: auto;
			block-size: calc(100dvh - var(--ren-sticky-top));
			margin-inline-start: calc(var(--ren-space-sm) * -1);
			padding: var(--ren-space-md) var(--ren-space-2xs) var(--ren-space-2xl) 0;
			background: none;
			box-shadow: none;

			.sections {
				display: none;
			}
		}
	}
</style>
