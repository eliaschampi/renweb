<script lang="ts">
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Boxes from '@lucide/svelte/icons/boxes';
	import ClipboardPenLine from '@lucide/svelte/icons/clipboard-pen-line';
	import { Alert, Card, Collapse, Heading } from '@renui/svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import InstallCommand from '$lib/InstallCommand.svelte';
	import { currentLang, link } from '$lib/i18n';
	import { docsUrl, libraryUrl, renVersion, sveltePeer } from '$lib/site';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const QuickStart = $derived(data.QuickStart);

	const COPY = {
		en: {
			title: 'Get started with RenUI',
			subtitle:
				'Install it, load the styles, pick a language and icons, and build your first screen.',
			requirement:
				'You need a Svelte 5 project. RenUI works with Svelte and SvelteKit and needs no backend. This is the version this site uses.',
			installTitle: '1. Install the packages',
			installNote: 'is optional: install it to import icons as components (step 4).',
			stylesTitle: '2. Load the styles once',
			stylesIntro:
				'In SvelteKit, do it in the root layout. @renui/svelte/styles includes tokens, base styles, layouts and utilities. Built-in copy is English by default; to use Spanish, call setRenLocale with renEs as shown here.',
			stylesNote:
				'Styles use cascade layers, so your own unlayered CSS always wins. Components import their own recipes, so pages carry only the CSS they use.',
			firstTitle: '3. Build your first screen',
			firstSubtitle: 'The preview and the code come from the same component.',
			iconsTitle: '4. Icons that fit each page',
			iconsIntro:
				'Pass Lucide components to icon props. With deep imports, each page ships only the icons it shows.',
			iconsLabel: 'Icons as components',
			registryTitle: 'Do you store icon names as data?',
			registryNote:
				'Names like icon="search" render nothing until you register them. Register once in the layout that needs them; the full map costs about 9.7 KB gzip, so avoid it on public pages.',
			registryLabel: 'Icon registry',
			schemeTitle: 'Optional: light, dark or system',
			schemeIntro:
				'ColorSchemeScript applies the preference before the first paint. The controller keeps it in this browser and follows system changes.',
			schemeLabel: 'Appearance control',
			schemeNote: 'Place the script and controller once, at the root. Try it in',
			schemeLink: 'Appearance',
			bunTitle: 'Optional: pages without a framework',
			bunIntro:
				'@renui/svelte/bun draws the same components with Bun.serve: a page sends one stylesheet and no script, except for what you mark as an island. It suits a shop, an article or a landing page; an application stays in SvelteKit.',
			bunNote: 'How to write one is in',
			bunLink: 'Pages on Bun',
			upgradeTitle: 'Moving up to version 5?',
			upgradeIntro:
				'From 4.x your components stay as they are. Your own CSS always wins over theirs now, also a rule on a bare element such as a or button, so look for those first. From 2.x, run the codemod and follow what it lists. Then check your app in light and dark.',
			upgradeNote: 'Details are in the',
			upgradeLink: 'upgrade guide',
			issueNote: 'Found a problem?',
			issueLink: 'Share it on GitHub',
			issueEnd: 'with the version and a small example.',
			componentsTitle: 'Explore components',
			componentsText: 'Styles and states with code examples.',
			formsTitle: 'Try a form',
			formsText: 'Connected controls and native validation.'
		},
		es: {
			title: 'Empieza con RenUI',
			subtitle: 'Instálala, carga los estilos, elige idioma e iconos y crea tu primera pantalla.',
			requirement:
				'Necesitas un proyecto Svelte 5. RenUI funciona con Svelte y SvelteKit y no requiere un backend. Esta es la versión que usa este sitio.',
			installTitle: '1. Instala los paquetes',
			installNote: 'es opcional: instálalo para importar iconos como componentes (paso 4).',
			stylesTitle: '2. Carga los estilos una sola vez',
			stylesIntro:
				'En SvelteKit, hazlo en el layout raíz. @renui/svelte/styles incluye tokens, estilos base, layouts y utilidades. La copia integrada está en inglés por defecto; para usar español, llama a setRenLocale con renEs como se muestra aquí.',
			stylesNote:
				'Los estilos usan capas de cascada, así que tu CSS sin capa siempre gana. Los componentes importan sus propias recetas, así las páginas solo incluyen el CSS que usan.',
			firstTitle: '3. Crea tu primera pantalla',
			firstSubtitle: 'La vista previa y el código provienen del mismo componente.',
			iconsTitle: '4. Iconos a la medida de cada página',
			iconsIntro:
				'Pasa componentes de Lucide a las props icon. Con importaciones profundas, cada página incluye solo los iconos que muestra.',
			iconsLabel: 'Iconos como componentes',
			registryTitle: '¿Guardas nombres de icono como datos?',
			registryNote:
				'Los nombres como icon="search" no renderizan nada hasta registrarlos. Regístralos una vez en el layout que los necesita; el mapa completo cuesta unos 9,7 KB gzip, así que evítalo en páginas públicas.',
			registryLabel: 'Registro de iconos',
			schemeTitle: 'Opcional: claro, oscuro o sistema',
			schemeIntro:
				'ColorSchemeScript aplica la preferencia antes del primer pintado. El controlador la conserva en este navegador y sigue los cambios del sistema.',
			schemeLabel: 'Control de apariencia',
			schemeNote: 'Coloca el script y el controlador una sola vez, en la raíz. Pruébalo en',
			schemeLink: 'Apariencia',
			bunTitle: 'Opcional: páginas sin framework',
			bunIntro:
				'@renui/svelte/bun dibuja los mismos componentes con Bun.serve: una página envía una hoja de estilos y ningún script, salvo lo que marques como isla. Va bien para una tienda, un artículo o una página de presentación; una aplicación se queda en SvelteKit.',
			bunNote: 'Cómo escribir una está en',
			bunLink: 'Páginas con Bun',
			upgradeTitle: '¿Subes a la versión 5?',
			upgradeIntro:
				'Desde la 4.x tus componentes quedan como están. Tu CSS ahora siempre gana al suyo, también una regla sobre un elemento suelto como a o button, así que búscalas primero. Desde la 2.x, ejecuta el codemod y sigue lo que liste. Después revisa tu aplicación en claro y oscuro.',
			upgradeNote: 'Más detalles en la',
			upgradeLink: 'guía de migración',
			issueNote: '¿Encontraste un problema?',
			issueLink: 'Compártelo en GitHub',
			issueEnd: 'con la versión y un ejemplo pequeño.',
			componentsTitle: 'Explorar componentes',
			componentsText: 'Estilos y estados con ejemplos de código.',
			formsTitle: 'Probar un formulario',
			formsText: 'Controles conectados y validación nativa.'
		}
	} as const;

	const t = $derived(COPY[currentLang()]);
</script>

<div class="ren-stack ren-stack--xl ren-min-width--0">
	<Heading level={1} title={t.title} description={t.subtitle} icon={BookOpen} />

	<Alert color="info" title={`RenUI ${renVersion} · Svelte ${sveltePeer}`}>{t.requirement}</Alert>

	<Card>
		{#snippet header()}<Heading title={t.installTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--sm ren-min-width--0">
			<InstallCommand packages={['@renui/svelte', '@lucide/svelte']} />
			<p class="ren-text--sm ren-text--muted">
				<code>@lucide/svelte</code>
				{t.installNote}
			</p>
		</div>
	</Card>

	<Card>
		{#snippet header()}<Heading title={t.stylesTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--md ren-min-width--0">
			<p>{t.stylesIntro}</p>
			<CodeBlock code={data.rootLayout} label="src/routes/+layout.svelte" />
			<p class="ren-text--sm ren-text--muted">{t.stylesNote}</p>
		</div>
	</Card>

	<section class="ren-stack ren-stack--md" aria-labelledby="first-screen">
		<Heading
			id="first-screen"
			title={t.firstTitle}
			description={t.firstSubtitle}
			level={2}
			size="lg"
		/>
		<div class="ren-grid ren-grid--columns-2 ren-grid--gap-lg">
			<QuickStart />
			<Card><CodeBlock code={data.quickStartCode} label="src/routes/+page.svelte" /></Card>
		</div>
	</section>

	<Card>
		{#snippet header()}<Heading title={t.iconsTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--md ren-min-width--0">
			<p>{t.iconsIntro}</p>
			<CodeBlock code={data.icons} label={t.iconsLabel} />
			<Collapse title={t.registryTitle}>
				<div class="ren-stack ren-stack--sm ren-min-width--0">
					<p class="ren-text--sm ren-text--muted">{t.registryNote}</p>
					<CodeBlock code={data.iconRegistry} label={t.registryLabel} />
				</div>
			</Collapse>
		</div>
	</Card>

	<Card>
		{#snippet header()}<Heading title={t.schemeTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--md ren-min-width--0">
			<p>{t.schemeIntro}</p>
			<CodeBlock code={data.colorScheme} label={t.schemeLabel} />
			<p class="ren-text--sm ren-text--muted">
				{t.schemeNote}
				<a href={link('/settings')} class="ren-text--primary">{t.schemeLink}</a>.
			</p>
		</div>
	</Card>

	<Card>
		{#snippet header()}<Heading title={t.bunTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--md ren-min-width--0">
			<p>{t.bunIntro}</p>
			<p class="ren-text--sm ren-text--muted">
				{t.bunNote}
				<a href={`${docsUrl}/BUN.md`} class="ren-text--primary">{t.bunLink}</a>.
			</p>
		</div>
	</Card>

	<Card>
		{#snippet header()}<Heading title={t.upgradeTitle} level={2} size="lg" />{/snippet}
		<div class="ren-stack ren-stack--md ren-min-width--0">
			<p>{t.upgradeIntro}</p>
			<p class="ren-text--sm ren-text--muted">
				{t.upgradeNote}
				<a href={`${docsUrl}/UPGRADE.md`} class="ren-text--primary">{t.upgradeLink}</a>.
				{t.issueNote}
				<a href={`${libraryUrl}/issues`} class="ren-text--primary">{t.issueLink}</a>
				{t.issueEnd}
			</p>
		</div>
	</Card>

	<div class="ren-grid ren-grid--columns-2 ren-grid--gap-md">
		<Card
			href={link('/components')}
			title={t.componentsTitle}
			description={t.componentsText}
			icon={Boxes}
		/>
		<Card
			href={link('/forms')}
			title={t.formsTitle}
			description={t.formsText}
			icon={ClipboardPenLine}
			color="secondary"
		/>
	</div>
</div>
