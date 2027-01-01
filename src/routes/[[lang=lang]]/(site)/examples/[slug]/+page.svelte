<script lang="ts">
	import CodeBlock from '$lib/CodeBlock.svelte';
	import { previewPath } from '$lib/docs/demos';
	import ExampleSwitch from '$lib/ExampleSwitch.svelte';
	import Frame from '$lib/Frame.svelte';
	import { currentLang, link } from '$lib/i18n';
	import { COMPONENTS, EXAMPLES, slugOf } from '$lib/navigation';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();

	const COPY = {
		en: {
			made: 'Made with',
			code: 'The code of this screen',
			fiction: 'The company, its people and its figures are made up. Nothing leaves your browser.'
		},
		es: {
			made: 'Hecha con',
			code: 'El código de esta pantalla',
			fiction: 'La empresa, sus personas y sus cifras son ficticias. Nada sale de tu navegador.'
		}
	} as const;

	const lang = currentLang();
	const t = COPY[lang];
	const example = $derived(EXAMPLES.find(({ path }) => slugOf(path) === data.slug) ?? EXAMPLES[0]);
	const parts = $derived(COMPONENTS.filter(({ path }) => example.uses.includes(slugOf(path))));
</script>

<div class="example">
	<ExampleSwitch current={data.slug} />
	<header class="ren-stack ren-stack--xs">
		<h1>{example.label[lang]}</h1>
		<p class="ren-text--lg ren-text--muted">{example.description[lang]}</p>
	</header>

	{#key data.slug}
		<div class="window">
			<Frame path={previewPath('examples', data.slug)} title={example.label[lang]} />
		</div>

		<p class="parts">
			<span class="ren-text--muted">{t.made}</span>
			{#each parts as part (part.path)}
				<a href={link(part.path)}>{part.label[lang]}</a>
			{/each}
		</p>

		<section class="ren-stack ren-stack--sm" aria-labelledby="code">
			<h2 id="code">{t.code}</h2>
			<p class="ren-text--muted">{t.fiction}</p>
			{#each data.files as file (file.label)}
				<CodeBlock {...file} />
			{/each}
		</section>
	{/key}
</div>

<style>
	.example {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-lg);
	}

	h1 {
		font-size: var(--ren-font-size-3xl);
	}

	h2 {
		font-size: var(--ren-font-size-2xl);
	}

	.window {
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-surface-radius);
		overflow: clip;
	}

	.parts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--ren-space-2xs) var(--ren-space-md);
		margin-block-end: var(--ren-space-lg);
	}
</style>
