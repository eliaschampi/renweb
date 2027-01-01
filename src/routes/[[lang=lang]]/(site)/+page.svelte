<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { Button, Card, SegmentedControl } from '@renui/svelte';
	import { BRANDS, brand } from '$lib/brand.svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import { colorScheme, themeChoices } from '$lib/color-scheme.svelte';
	import { previewPath } from '$lib/docs/demos';
	import Frame from '$lib/Frame.svelte';
	import { currentLang, link } from '$lib/i18n';
	import InstallCommand from '$lib/InstallCommand.svelte';
	import { COMPONENTS, EXAMPLES, slugOf } from '$lib/navigation';
	import { docsUrl, libraryUrl } from '$lib/site';

	const COUNT = COMPONENTS.length;
	const COPY = {
		en: {
			title: 'Svelte 5 components of glass and light',
			lead: `${COUNT} components and the frames that hold them together, from a sign-in form to an editor. Your brand color lights all of it.`,
			start: 'Get started',
			all: `See the ${COUNT} components`,
			light: 'Change the light',
			lightText: 'One CSS property. This page and the app below follow it.',
			brand: 'Brand color',
			theme: 'Theme',
			screens: 'Screens made with RenUI',
			screensText: 'This is the real app, not a picture: press, filter, drag and write.',
			screen: 'Screen',
			code: 'See the code of this screen',
			reasons: [
				{
					title: 'You pay for what you render',
					text: 'A Button is 2.5 KB with its CSS and the global styles are 6.2 KB, gzipped. There is no theme provider and no CSS-in-JS.',
					label: 'Measured sizes',
					href: `${libraryUrl}#lightweight-contract`
				},
				{
					title: 'The browser does the work',
					text: 'A Dialog is a dialog, a Collapse is a details, and menus open in the top layer. Focus, Escape and real links come with them.',
					label: 'How it is designed',
					href: `${docsUrl}/GUIDE.md#6-design-language`
				},
				{
					title: 'English and Spanish inside',
					text: 'Every label, placeholder, date and currency of the library changes language with one call. This site does it on every page.',
					label: 'Language and formats',
					href: `${docsUrl}/GUIDE.md#language-and-formatting`
				}
			]
		},
		es: {
			title: 'Componentes Svelte 5 de vidrio y luz',
			lead: `${COUNT} componentes y los marcos que los sostienen, desde un formulario de acceso hasta un editor. El color de tu marca lo ilumina todo.`,
			start: 'Primeros pasos',
			all: `Ver los ${COUNT} componentes`,
			light: 'Cambia la luz',
			lightText: 'Una propiedad de CSS. Esta página y la aplicación de abajo la siguen.',
			brand: 'Color de marca',
			theme: 'Tema',
			screens: 'Pantallas hechas con RenUI',
			screensText: 'Es la aplicación de verdad, no una imagen: pulsa, filtra, arrastra y escribe.',
			screen: 'Pantalla',
			code: 'Ver el código de esta pantalla',
			reasons: [
				{
					title: 'Pagas por lo que muestras',
					text: 'Un Button pesa 2,5 KB con su CSS y los estilos globales 6,2 KB, comprimidos. No hay proveedor de tema ni CSS-in-JS.',
					label: 'Tamaños medidos',
					href: `${libraryUrl}#lightweight-contract`
				},
				{
					title: 'El navegador hace el trabajo',
					text: 'Un Dialog es un dialog, un Collapse es un details y los menús se abren en la capa superior. El foco, Escape y los enlaces reales vienen con ellos.',
					label: 'Cómo está diseñada',
					href: `${docsUrl}/GUIDE.md#6-design-language`
				},
				{
					title: 'Inglés y español de serie',
					text: 'Cada etiqueta, ayuda, fecha y moneda de la biblioteca cambia de idioma con una llamada. Este sitio lo hace en todas sus páginas.',
					label: 'Idioma y formatos',
					href: `${docsUrl}/GUIDE.md#language-and-formatting`
				}
			]
		}
	};

	const lang = currentLang();
	const t = COPY[lang];

	const brands = BRANDS.map(({ value, label }) => ({ value, label: label[lang] }));
	const themes = themeChoices.map(({ value, label }) => ({ value, label: label[lang] }));
	const SHOWN = ['dashboard', 'editor', 'inbox', 'shop'];
	const screens = EXAMPLES.filter(({ path }) => SHOWN.includes(slugOf(path))).map((item) => ({
		value: slugOf(item.path),
		label: item.label[lang]
	}));

	let screen = $state<string | number>(SHOWN[0]);
	const seed = $derived(BRANDS.find(({ value }) => value === brand.current)?.seed);
	const shown = $derived(screens.find(({ value }) => value === screen) ?? screens[0]);
</script>

<div class="hero">
	<div class="hero__text">
		<h1>{t.title}</h1>
		<p class="hero__lead">{t.lead}</p>
		<div class="hero__install"><InstallCommand /></div>
		<div class="ren-flex ren-flex--wrap ren-flex--gap-sm">
			<Button
				variant="filled"
				size="lg"
				href={link('/getting-started')}
				icon={ArrowRight}
				iconAfter
			>
				{t.start}
			</Button>
			<Button variant="border" size="lg" href={link('/components')}>{t.all}</Button>
		</div>
	</div>

	<Card lit level={2} title={t.light} description={t.lightText}>
		<SegmentedControl
			options={brands}
			value={brand.current}
			onchange={brand.set}
			fullWidth
			aria-label={t.brand}
		/>
		<SegmentedControl
			options={themes}
			value={colorScheme.preference}
			onchange={(value) => colorScheme.setPreference(value as typeof colorScheme.preference)}
			fullWidth
			aria-label={t.theme}
		/>
		<CodeBlock code={`:root {\n  --ren-brand-primary:\n    ${seed};\n}`} label="app.css" />
	</Card>
</div>

<section class="screens" aria-labelledby="screens">
	<div class="screens__head">
		<div class="ren-stack ren-stack--2xs">
			<h2 id="screens">{t.screens}</h2>
			<p class="ren-text--lg ren-text--muted">{t.screensText}</p>
		</div>
		<SegmentedControl options={screens} bind:value={screen} aria-label={t.screen} />
	</div>
	<div class="window">
		<Frame path={previewPath('examples', shown.value)} title={shown.label} />
	</div>
	<p><a href={link(`/examples/${shown.value}`)}>{t.code}</a></p>
</section>

<div class="reasons">
	{#each t.reasons as reason (reason.title)}
		<section class="ren-stack ren-stack--xs">
			<h2>{reason.title}</h2>
			<p class="ren-text--lg ren-text--muted">{reason.text}</p>
			<p><a href={reason.href}>{reason.label}</a></p>
		</section>
	{/each}
</div>

<style>
	/* La luz de la marca cae de lado a lado sobre la entrada y se apaga donde empieza la lectura. */
	.hero {
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-items: center;
		gap: var(--ren-space-2xl);
		padding-block: var(--ren-space-2xl) var(--ren-space-4xl);
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: calc(var(--ren-space-2xl) * -1) calc(50% - 50vw) -22rem;
		z-index: -1;
		background: var(--ren-ambient), var(--ren-color-canvas);
		mask: linear-gradient(#000 60%, transparent);
	}

	.hero__text {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-lg);
	}

	h1 {
		max-inline-size: 14ch;
		font-size: clamp(2.5rem, 6vw, 4.25rem);
		line-height: 1.02;
		letter-spacing: -0.035em;
	}

	.hero__install {
		max-inline-size: 32rem;
	}

	.hero__lead {
		max-inline-size: 44ch;
		font-size: var(--ren-font-size-xl);
		line-height: var(--ren-line-height-relaxed);
	}

	h2 {
		font-size: var(--ren-font-size-2xl);
	}

	.screens {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-md);
	}

	.screens__head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: var(--ren-space-md);
	}

	.window {
		overflow: clip;
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-surface-radius);
		box-shadow: var(--ren-shadow-lg);
	}

	.reasons {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
		gap: var(--ren-space-2xl);
		padding-block-start: var(--ren-space-5xl);
	}

	@media (width > 64rem) {
		.hero {
			grid-template-columns: minmax(0, 1fr) 28rem;
			gap: var(--ren-space-5xl);
		}
	}
</style>
