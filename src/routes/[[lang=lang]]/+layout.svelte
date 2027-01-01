<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { renEs, setRenLocale } from '@renui/svelte';
	import { ColorSchemeScript } from '@renui/svelte/color-scheme';
	import { renDriveEs } from '@renui/svelte/drive';
	import '@renui/svelte/styles';
	import { brand } from '$lib/brand.svelte';
	import { colorScheme, colorSchemeOptions } from '$lib/color-scheme.svelte';
	import { currentLang } from '$lib/i18n';
	import { siteLocales } from '$lib/site';
	import '$lib/light.css';
	import '$lib/site.css';

	// Lo que necesitan por igual el sitio y las pantallas a ventana completa.
	const { children }: { children: Snippet } = $props();

	const MESSAGES = { ...renEs, ...renDriveEs };

	setRenLocale(() =>
		currentLang() === 'es' ? { ...siteLocales.es, messages: MESSAGES } : siteLocales.en
	);

	// La navegación cliente no recarga `app.html`: el idioma del documento se mantiene aquí.
	$effect(() => {
		document.documentElement.lang = currentLang();
	});

	onMount(colorScheme.start);
	onMount(brand.start);
</script>

<ColorSchemeScript {...colorSchemeOptions} />
{@render children()}
