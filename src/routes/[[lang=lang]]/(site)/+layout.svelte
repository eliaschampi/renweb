<script lang="ts">
	import Languages from '@lucide/svelte/icons/languages';
	import Menu from '@lucide/svelte/icons/menu';
	import Sparkles from '@lucide/svelte/icons/sparkles';
	import type { Snippet } from 'svelte';
	import { Button, IconTile } from '@renui/svelte';
	import Appearance from '$lib/Appearance.svelte';
	import { LANGS, currentLang, link, sitePath, type Lang, type SitePath } from '$lib/i18n';
	import { DOC_ITEMS, NAV_ITEMS, navItemFor, pageTitle } from '$lib/navigation';
	import Search from '$lib/Search.svelte';
	import { libraryUrl, packageUrl, renVersion, repositoryUrl, siteUrl } from '$lib/site';
	import SiteNav from '$lib/SiteNav.svelte';

	const { children }: { children: Snippet } = $props();

	const COPY = {
		en: {
			skip: 'Skip to content',
			menu: 'Menu',
			home: 'RenUI, home',
			sections: 'Sections',
			docs: 'Docs',
			components: 'Components',
			examples: 'Examples',
			otherLanguage: 'Leer en español',
			issue: 'Report an issue',
			contribute: 'Contribute to this site'
		},
		es: {
			skip: 'Saltar al contenido',
			menu: 'Menú',
			home: 'RenUI, inicio',
			sections: 'Secciones',
			docs: 'Guía',
			components: 'Componentes',
			examples: 'Ejemplos',
			otherLanguage: 'Read in English',
			issue: 'Reportar un problema',
			contribute: 'Contribuir a este sitio'
		}
	} as const;
	const OG_LOCALE: Record<Lang, string> = { en: 'en_US', es: 'es_PE' };

	const lang = $derived(currentLang());
	const t = $derived(COPY[lang]);
	const otherLang = $derived<Lang>(lang === 'en' ? 'es' : 'en');
	const path = $derived(sitePath());
	const item = $derived(navItemFor(path) ?? NAV_ITEMS[0]);
	const title = $derived(pageTitle(item, lang));

	const inComponents = $derived(path.startsWith('/components'));
	const inExamples = $derived(path.startsWith('/examples'));
	const inDocs = $derived(inComponents || DOC_ITEMS.includes(item));
	const sections = $derived<{ label: string; path: SitePath; current: boolean }[]>([
		{ label: t.docs, path: '/getting-started', current: inDocs && !inComponents },
		{ label: t.components, path: '/components', current: inComponents },
		{ label: t.examples, path: '/examples', current: inExamples }
	]);

	const absoluteUrl = (target: Lang): string => {
		const prefix = target === 'es' ? '/es' : '';
		return `${siteUrl}${prefix}${path === '/' ? (prefix ? '' : '/') : path}`;
	};
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={item.description[lang]} />
	<link rel="canonical" href={absoluteUrl(lang)} />
	{#each LANGS as target (target)}
		<link rel="alternate" hreflang={target} href={absoluteUrl(target)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={absoluteUrl('en')} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={item.description[lang]} />
	<meta property="og:url" content={absoluteUrl(lang)} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="RenUI" />
	<meta property="og:locale" content={OG_LOCALE[lang]} />
</svelte:head>

{#snippet sectionLinks()}
	{#each sections as section (section.path)}
		<a href={link(section.path)} aria-current={section.current ? 'true' : undefined}>
			{section.label}
		</a>
	{/each}
{/snippet}

<div class={['site', inDocs && 'site--docs']}>
	<a class="skip" href="#main">{t.skip}</a>

	<header>
		<div class="bar">
			<span class="bar__menu">
				<Button
					variant="ghost"
					color="secondary"
					icon={Menu}
					popovertarget="site-nav"
					aria-label={t.menu}
				/>
			</span>
			<a class="brand" href={link('/')} aria-label={t.home}>
				<IconTile icon={Sparkles} size="sm" />
				<strong>RenUI</strong>
				<small>v{renVersion}</small>
			</a>
			<nav class="sections" aria-label={t.sections}>{@render sectionLinks()}</nav>
			<div class="bar__end">
				<Search />
				<Button
					variant="ghost"
					color="secondary"
					size="sm"
					icon={Languages}
					href={link(path, otherLang)}
					aria-label={t.otherLanguage}
				>
					{otherLang.toUpperCase()}
				</Button>
				<Appearance />
				<span class="bar__github">
					<Button variant="ghost" color="secondary" size="sm" href={libraryUrl}>GitHub</Button>
				</span>
			</div>
		</div>
	</header>

	<div class="body">
		<SiteNav docked={inDocs} sections={sectionLinks} />
		<main id="main" tabindex="-1">
			<!-- Las páginas leen su idioma una sola vez: al cambiarlo se montan de nuevo. -->
			{#key lang}
				{@render children()}
			{/key}
		</main>
	</div>

	<footer>
		<span>RenUI v{renVersion} · MIT</span>
		<a href={packageUrl}>npm</a>
		<a href={libraryUrl}>GitHub</a>
		<a href={`${libraryUrl}/issues`}>{t.issue}</a>
		<a href={`${repositoryUrl}/blob/main/CONTRIBUTING.md`}>{t.contribute}</a>
	</footer>
</div>

<style>
	/* Un documento se lee: barra, índice y columna de texto. `AppShell` es el marco de una
	   aplicación, y como tal se enseña en los ejemplos. */
	:global(:root:has(.site)) {
		scroll-padding-block-start: 5.5rem;
	}

	.site {
		--ren-sticky-top: 3.5rem;
		--site-edge: clamp(var(--ren-space-md), 3vw, var(--ren-space-2xl));
		display: flex;
		flex-direction: column;
		min-block-size: 100dvh;
		background: var(--ren-color-surface);
	}

	/* Los enlaces del texto siguen la marca; los de un componente ya traen lo suyo. */
	:global(:where(#main p > a)) {
		color: var(--ren-color-primary);
		text-underline-offset: 0.2em;
	}

	.skip:not(:focus) {
		position: fixed;
		translate: 0 -200%;
	}

	header {
		position: sticky;
		inset-block-start: 0;
		z-index: 2;
		background: var(--ren-color-surface);
		border-block-end: var(--ren-border-width-thin) solid var(--ren-color-border);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: var(--ren-space-xs);
		max-inline-size: 104rem;
		block-size: calc(var(--ren-sticky-top) - var(--ren-border-width-thin));
		margin-inline: auto;
		padding-inline: var(--site-edge);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: var(--ren-space-xs);
		color: inherit;
		font-size: var(--ren-font-size-lg);
		text-decoration: none;
	}

	.sections {
		display: flex;
		gap: var(--ren-space-2xs);
		margin-inline-start: var(--ren-space-lg);
	}

	.sections > :global(a) {
		padding: var(--ren-space-xs) var(--ren-space-sm);
		border-radius: var(--ren-radius-control);
		color: var(--ren-color-text-muted);
		font-weight: var(--ren-font-weight-medium);
		text-decoration: none;
	}

	.sections > :global(a:hover),
	.sections > :global(a[aria-current]) {
		color: var(--ren-color-text);
	}

	.sections > :global(a[aria-current]) {
		background: var(--ren-color-hover);
	}

	.bar__end {
		display: flex;
		align-items: center;
		gap: var(--ren-space-2xs);
		margin-inline-start: auto;
	}

	.body {
		flex: 1;
		inline-size: 100%;
		max-inline-size: 104rem;
		margin-inline: auto;
		padding-inline: var(--site-edge);
	}

	main {
		min-inline-size: 0;
		padding-block: var(--ren-space-2xl) var(--ren-space-5xl);
		outline: none;
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		gap: var(--ren-space-xs) var(--ren-space-lg);
		padding: var(--ren-space-lg) var(--site-edge);
		border-block-start: var(--ren-border-width-thin) solid var(--ren-color-border);
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-sm);
	}

	footer a {
		color: inherit;
	}

	@media (width > 64rem) {
		.bar__menu {
			display: none;
		}

		.site--docs .body {
			display: grid;
			grid-template-columns: 15rem minmax(0, 1fr);
			gap: var(--ren-space-3xl);
		}
	}

	@media (width <= 64rem) {
		.sections,
		.bar__github {
			display: none;
		}
	}

	@media (width <= 30rem) {
		.brand small {
			display: none;
		}
	}
</style>
