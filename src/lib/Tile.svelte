<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href: string;
		title: string;
		description: string;
		/** Lo que enseña llena la imagen, sin margen de luz alrededor. */
		fill?: boolean;
		children: Snippet;
	}

	const { href, title, description, fill = false, children }: Props = $props();
</script>

<!-- Una demo viva como imagen: se ve, no se usa. Toda la pieza es el enlace a su página. -->
<article>
	<div class={['stage', fill && 'stage--fill']} inert>{@render children()}</div>
	<h3><a {href}>{title}</a></h3>
	<p>{description}</p>
</article>

<style>
	article {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-content: start;
	}

	.stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-content: safe center;
		block-size: var(--tile-image, 13rem);
		margin-block-end: var(--ren-space-sm);
		padding: var(--ren-space-md);
		overflow: clip;
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-radius-panel);
		transition: border-color var(--ren-duration-fast) var(--ren-easing-default);
	}

	.stage > :global(*) {
		zoom: 0.8;
	}

	.stage--fill {
		align-content: start;
		padding: 0;
	}

	.stage--fill > :global(*) {
		zoom: 1;
	}

	article:hover .stage {
		border-color: var(--ren-color-primary);
	}

	h3 {
		font-size: var(--ren-font-size-lg);
	}

	a {
		border-radius: var(--ren-radius-panel);
		color: inherit;
		text-decoration: none;
	}

	a::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}

	p {
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-sm);
	}
</style>
