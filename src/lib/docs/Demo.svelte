<script lang="ts">
	import { Card } from '@renui/svelte';
	import type { Component } from 'svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import Frame from '$lib/Frame.svelte';
	import { previewPath } from './demos';
	import type { DocSectionView } from './types';

	interface Props {
		slug: string;
		section: DocSectionView;
		/** La demo, salvo que solo se enseñe su código o se ejecute en un marco. */
		demo?: Component;
		bare?: boolean;
	}

	const { slug, section, demo: Demo, bare = false }: Props = $props();
</script>

<div class="demo">
	{#if section.frame && section.demo}
		<Frame path={previewPath(slug, section.demo)} title={section.title} />
	{:else if Demo}
		<div class="demo__stage stage">
			{#if bare}<Demo />{:else}<Card spaced={false}><Demo /></Card>{/if}
		</div>
	{/if}
	{#if section.code}
		<CodeBlock code={section.code} label={`${section.demo}.svelte`} />
	{/if}
	{#if section.snippet}
		<CodeBlock {...section.snippet} />
	{/if}
</div>

<style>
	/* La demo y su código son una sola pieza. */
	.demo {
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-surface-radius);
		overflow: clip;
	}

	.demo__stage {
		padding: clamp(var(--ren-space-md), 4vw, var(--ren-space-2xl));
	}

	.demo > :global(.code) {
		border: 0;
		border-radius: 0;
	}

	.demo > :global(:not(:first-child)) {
		border-block-start: var(--ren-border-width-thin) solid var(--ren-color-border);
	}
</style>
