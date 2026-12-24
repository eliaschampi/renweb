<script lang="ts">
	import Languages from '@lucide/svelte/icons/languages';
	import Sparkles from '@lucide/svelte/icons/sparkles';
	import { onMount, type Snippet } from 'svelte';
	import {
		AppShell,
		Button,
		IconTile,
		SegmentedControl,
		Toaster,
		renEs,
		setRenLocale,
		type NavItem as ShellNavItem
	} from '@renui/svelte';
	import { ColorSchemeScript } from '@renui/svelte/color-scheme';
	import '@renui/svelte/styles';
	import {
		colorScheme,
		colorSchemeOptions,
		setThemePreference,
		themeChoices
	} from '$lib/color-scheme.svelte';
	import { navigationRail } from '$lib/navigation-rail.svelte';
	import { LANGS, currentLang, link, sitePath, type Lang } from '$lib/i18n';
	import { NAVIGATION, isGroup, navItemFor, pageTitle } from '$lib/navigation';
	import {
		libraryUrl,
		renVersion,
		packageUrl,
		repositoryUrl,
		siteLocales,
		siteUrl
	} from '$lib/site';
	import { toaster } from '$lib/toaster';

	const { children }: { children: Snippet } = $props();

	const COPY = {
		en: {
			navigation: 'Main navigation',
			home: 'RenUI, home',
			theme: 'Interface theme',
			otherLanguage: 'Leer en español',
			issue: 'Report an issue',
			contribute: 'Contribute to this site'
		},
		es: {
			navigation: 'Navegación principal',
			home: 'RenUI, inicio',
			theme: 'Tema de la interfaz',
			otherLanguage: 'Read in English',
			issue: 'Reportar un problema',
			contribute: 'Contribuir a este sitio'
		}
	} as const;
	const OG_LOCALE: Record<Lang, string> = { en: 'en_US', es: 'es_PE' };

	const lang = $derived(currentLang());
	const t = $derived(COPY[lang]);
	const otherLang = $derived<Lang>(lang === 'en' ? 'es' : 'en');

	setRenLocale(() =>
		currentLang() === 'es' ? { ...siteLocales.es, messages: renEs } : siteLocales.en
	);

	const path = $derived(sitePath());
	const item = $derived(navItemFor(path));
	const title = $derived(pageTitle(item, lang));
	const themeOptions = $derived(
		themeChoices.map(({ value, icon, label }) => ({ value, icon, ariaLabel: label[lang] }))
	);
	const items = $derived<ShellNavItem[]>(
		NAVIGATION.map((entry) =>
			isGroup(entry)
				? {
						label: entry.label[lang],
						icon: entry.icon,
						items: entry.items.map((child) => ({
							label: child.label[lang],
							href: link(child.path),
							icon: child.icon,
							current: child === item
						}))
					}
				: {
						label: entry.label[lang],
						href: link(entry.path),
						icon: entry.icon,
						current: entry === item
					}
		)
	);

	const absoluteUrl = (target: Lang): string => {
		const prefix = target === 'es' ? '/es' : '';
		return `${siteUrl}${prefix}${path === '/' ? (prefix ? '' : '/') : path}`;
	};

	// La navegación cliente no recarga `app.html`: el idioma del documento se mantiene aquí.
	$effect(() => {
		document.documentElement.lang = lang;
	});

	onMount(colorScheme.start);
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

<ColorSchemeScript {...colorSchemeOptions} />

<AppShell {items} bind:rail={navigationRail.rail} aria-label={t.navigation}>
	{#snippet header()}
		<a class="brand" href={link('/')} aria-label={t.home}>
			<IconTile icon={Sparkles} color="primary" size="md" />
			<span class="brand__text">
				<strong class="ren-text--lg">RenUI</strong>
				<span class="ren-text--xs ren-text--muted">v{renVersion} · Svelte 5</span>
			</span>
		</a>
	{/snippet}

	{#snippet actions()}
		<Button
			variant="ghost"
			size="sm"
			icon={Languages}
			href={link(path, otherLang)}
			aria-label={t.otherLanguage}
			title={t.otherLanguage}
		>
			{otherLang.toUpperCase()}
		</Button>
		<span class="shell-github">
			<Button variant="ghost" size="sm" href={libraryUrl}>GitHub</Button>
		</span>
		<SegmentedControl
			value={colorScheme.preference}
			options={themeOptions}
			aria-label={t.theme}
			onchange={setThemePreference}
		/>
	{/snippet}

	{#key lang}
		{@render children()}
	{/key}

	<footer
		class="ren-flex ren-flex--wrap ren-flex--gap-md ren-padding-y--md ren-text--sm ren-text--muted"
	>
		<span>RenUI v{renVersion} · MIT</span>
		<a class="ren-text--muted" href={packageUrl}>npm</a>
		<a class="ren-text--muted" href={`${libraryUrl}/issues`}>{t.issue}</a>
		<a class="ren-text--muted" href={`${repositoryUrl}/blob/main/CONTRIBUTING.md`}>
			{t.contribute}
		</a>
	</footer>
</AppShell>

<Toaster {toaster} placement="bottom-end" />

<style>
	.brand {
		display: flex;
		align-items: center;
		gap: var(--ren-space-sm);
		min-inline-size: 0;
		color: inherit;
		text-decoration: none;
	}

	.brand__text {
		display: flex;
		flex-direction: column;
		min-inline-size: 0;
		line-height: var(--ren-line-height-tight);
	}

	.shell-github {
		display: contents;
	}

	/* En pantallas estrechas el título de la página necesita el espacio; el
	   repositorio sigue en el pie. */
	@media (width < 44rem) {
		.shell-github {
			display: none;
		}
	}

	/* En el riel solo cabe la marca; el nombre sigue disponible para lectores de pantalla. */
	@container (width < 8rem) {
		.brand {
			justify-content: center;
		}

		.brand__text {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
	}
</style>
