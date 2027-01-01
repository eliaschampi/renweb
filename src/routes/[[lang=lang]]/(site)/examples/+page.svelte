<script lang="ts">
	import { previewPath } from '$lib/docs/demos';
	import Frame from '$lib/Frame.svelte';
	import { currentLang, link } from '$lib/i18n';
	import { EXAMPLES, navItemFor, slugOf } from '$lib/navigation';
	import Tile from '$lib/Tile.svelte';

	const lang = currentLang();
	const page = navItemFor('/examples');
</script>

<div class="ren-stack gallery">
	<header class="ren-stack ren-stack--sm">
		<h1>{page?.label[lang]}</h1>
		<p class="ren-text--xl ren-text--muted">{page?.description[lang]}</p>
	</header>
	<div class="tiles">
		{#each EXAMPLES as item (item.path)}
			<Tile
				href={link(item.path)}
				title={item.label[lang]}
				description={item.description[lang]}
				fill
			>
				<Frame still path={previewPath('examples', slugOf(item.path))} title={item.label[lang]} />
			</Tile>
		{/each}
	</div>
</div>

<style>
	.gallery {
		gap: var(--ren-space-2xl);
	}

	h1 {
		font-size: var(--ren-font-size-4xl);
	}

	.tiles {
		--tile-image: auto;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(24rem, 100%), 1fr));
		gap: var(--ren-space-2xl) var(--ren-space-lg);
	}
</style>
