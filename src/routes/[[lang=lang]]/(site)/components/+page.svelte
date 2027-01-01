<script lang="ts">
	import { Card } from '@renui/svelte';
	import { previewPath } from '$lib/docs/demos';
	import Frame from '$lib/Frame.svelte';
	import { currentLang, link } from '$lib/i18n';
	import { COMPONENT_GROUPS, COMPONENTS, navItemFor } from '$lib/navigation';
	import Tile from '$lib/Tile.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	const lang = currentLang();
	const page = navItemFor('/components');
	const COUNT = { en: 'components', es: 'componentes' };
</script>

<div class="catalog">
	<header class="ren-stack ren-stack--sm">
		<h1>{COMPONENTS.length} {COUNT[lang]}</h1>
		<p class="ren-text--xl ren-text--muted">{page?.description[lang]}</p>
	</header>

	{#each COMPONENT_GROUPS as group (group.id)}
		<section class="ren-stack ren-stack--md" aria-labelledby={`group-${group.id}`}>
			<h2 id={`group-${group.id}`}>{group.label[lang]}</h2>
			<div class="tiles">
				{#each group.items as item (item.path)}
					{const preview = $derived(data.previews.get(item.path))}
					<Tile
						href={link(item.path)}
						title={item.label[lang]}
						description={item.description[lang]}
						fill={preview?.frame !== undefined}
					>
						{#if preview?.frame}
							<Frame
								still
								path={previewPath(preview.slug, preview.frame)}
								title={item.label[lang]}
							/>
						{:else if preview?.Demo && preview.bare}
							<preview.Demo />
						{:else if preview?.Demo}
							<Card spaced={false}><preview.Demo /></Card>
						{/if}
					</Tile>
				{/each}
			</div>
		</section>
	{/each}
</div>

<style>
	.catalog {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-4xl);
	}

	h1 {
		font-size: var(--ren-font-size-4xl);
	}

	h2 {
		font-size: var(--ren-font-size-2xl);
	}

	.tiles {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr));
		gap: var(--ren-space-xl) var(--ren-space-lg);
	}
</style>
