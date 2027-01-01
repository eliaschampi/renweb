<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Check from '@lucide/svelte/icons/check';
	import X from '@lucide/svelte/icons/x';
	import { Button, Icon, type IconComponent } from '@renui/svelte';
	import type { Component } from 'svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import { currentLang, link, type SitePath } from '$lib/i18n';
	import { DOC_ITEMS, DOCS_MENU, EXAMPLES, slugOf } from '$lib/navigation';
	import Demo from './Demo.svelte';
	import PageIndex from './PageIndex.svelte';
	import Playground from './Playground.svelte';
	import PropsTable from './PropsTable.svelte';
	import type { DocView } from './types';

	interface Props {
		path: string;
		doc: DocView;
		demos: (Component | undefined)[];
		playground?: Component<Record<string, unknown>>;
	}

	const { path, doc, demos, playground }: Props = $props();

	const COPY = {
		en: {
			importLabel: 'Import',
			play: 'Try its variants',
			when: 'When to use it',
			use: 'Use it for',
			avoid: 'Use something else for',
			screens: 'See it at work',
			next: 'Previous and next page'
		},
		es: {
			importLabel: 'Importar',
			play: 'Prueba sus variantes',
			when: 'Cuándo usarlo',
			use: 'Úsalo para',
			avoid: 'Usa otra cosa para',
			screens: 'Míralo en uso',
			next: 'Página anterior y siguiente'
		}
	} as const;

	const lang = $derived(currentLang());
	const t = $derived(COPY[lang]);
	const position = $derived(DOC_ITEMS.findIndex((item) => item.path === path));
	const item = $derived(DOC_ITEMS[position]);
	const group = $derived(DOCS_MENU.find(({ items }) => items.includes(item)));
	const slug = $derived(slugOf(path));
	const screens = $derived(EXAMPLES.filter(({ uses }) => uses.includes(slug)));
	const choices = $derived(
		doc.use && doc.avoid
			? [
					{ title: t.use, entries: doc.use, icon: Check as IconComponent },
					{ title: t.avoid, entries: doc.avoid, icon: X as IconComponent }
				]
			: []
	);
	const index = $derived([
		...(doc.play ? [{ id: 'play', title: t.play }] : []),
		...doc.sections.map(({ id, title }) => ({ id, title })),
		...(choices.length ? [{ id: 'when', title: t.when }] : []),
		...(doc.props ? [{ id: 'props', title: 'Props' }] : [])
	]);

	const resolveLink = (href: string) => (href.startsWith('/') ? link(href as SitePath) : href);
</script>

<div class="doc">
	<article>
		<header>
			<p class="ren-text--sm ren-text--muted">{group?.label[lang]}</p>
			<h1>{item.label[lang]}</h1>
			<p class="lead">{item.description[lang]}</p>
			{#if doc.importLine}
				<CodeBlock code={doc.importLine} label={t.importLabel} />
			{/if}
		</header>

		{#if doc.play && playground}
			<section id="play">
				<h2>{t.play}</h2>
				<Playground {...doc.play} demo={playground} bare={doc.bare} />
			</section>
		{/if}

		{#each doc.sections as section, index (section.id)}
			<section id={section.id}>
				<h2>{section.title}</h2>
				<p>{section.text}</p>
				{#if section.links}
					<p class="links">
						{#each section.links as target (target.href)}
							<a href={resolveLink(target.href)}>{target.label}</a>
						{/each}
					</p>
				{/if}
				{#if section.demo || section.snippet}
					<Demo {slug} {section} demo={demos[index]} bare={doc.bare} />
				{/if}
			</section>
		{/each}

		{#if choices.length}
			<section id="when">
				<h2>{t.when}</h2>
				<div class="ren-grid ren-grid--columns-2 ren-grid--gap-lg">
					{#each choices as { title, entries, icon } (title)}
						<div class="ren-stack ren-stack--xs">
							<h3>{title}</h3>
							<ul class="ren-stack ren-stack--xs">
								{#each entries as entry (entry)}
									<li class="ren-flex ren-flex--gap-xs">
										<Icon {icon} size="sm" color={icon === Check ? 'success' : 'muted'} />
										<span>{entry}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
				{#if screens.length}
					<p class="links">
						<span>{t.screens}:</span>
						{#each screens as screen (screen.path)}
							<a href={link(screen.path)}>{screen.label[lang]}</a>
						{/each}
					</p>
				{/if}
			</section>
		{/if}

		{#if doc.props}
			<section id="props">
				<h2>Props</h2>
				{#if doc.propsNote}<p>{doc.propsNote}</p>{/if}
				<PropsTable props={doc.props} label={item.label.en} />
				{#each doc.moreProps ?? [] as more (more.title)}
					<h3>{more.title}</h3>
					<PropsTable props={more.props} label={more.title} />
				{/each}
			</section>
		{/if}

		<nav class="ren-flex ren-flex--wrap ren-justify--between ren-flex--gap-sm" aria-label={t.next}>
			{#each [-1, 1] as step (step)}
				{const target = $derived(DOC_ITEMS[position + step])}
				{#if target}
					<Button
						variant="ghost"
						icon={step < 0 ? ArrowLeft : ArrowRight}
						iconAfter={step > 0}
						href={link(target.path)}
					>
						{target.label[lang]}
					</Button>
				{:else}
					<span></span>
				{/if}
			{/each}
		</nav>
	</article>
	<PageIndex entries={index} />
</div>

<style>
	article {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-4xl);
		max-inline-size: 60rem;
	}

	header,
	section {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-md);
	}

	header {
		gap: var(--ren-space-sm);
	}

	h1 {
		font-size: var(--ren-font-size-4xl);
	}

	h2 {
		font-size: var(--ren-font-size-2xl);
	}

	p {
		max-inline-size: 68ch;
		font-size: var(--ren-font-size-lg);
		line-height: var(--ren-line-height-relaxed);
	}

	section > h2 + p {
		margin-block-start: calc(var(--ren-space-xs) * -1);
		color: var(--ren-color-text-muted);
	}

	.lead {
		margin-block-end: var(--ren-space-sm);
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-xl);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--ren-space-2xs) var(--ren-space-md);
	}

	ul {
		list-style: none;
	}

	@media (width > 80rem) {
		.doc {
			display: grid;
			grid-template-columns: minmax(0, 60rem) 13rem;
			justify-content: space-between;
			gap: var(--ren-space-3xl);
		}
	}
</style>
