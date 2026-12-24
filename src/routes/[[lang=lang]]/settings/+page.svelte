<script lang="ts">
	import Palette from '@lucide/svelte/icons/palette';
	import RefreshCcw from '@lucide/svelte/icons/refresh-ccw';
	import SunMoon from '@lucide/svelte/icons/sun-moon';
	import {
		Alert,
		Button,
		Card,
		Chip,
		Fieldset,
		Fact,
		Heading,
		Radio,
		SegmentedControl,
		type RenColor
	} from '@renui/svelte';
	import {
		colorScheme,
		resolvedThemeLabel,
		setThemePreference,
		themeChoices
	} from '$lib/color-scheme.svelte';
	import { currentLang } from '$lib/i18n';
	import { navigationRail } from '$lib/navigation-rail.svelte';
	import { toaster } from '$lib/toaster';

	const COPY = {
		en: {
			title: 'Appearance',
			subtitle: 'Try the themes and fit the navigation to the way you browse.',
			reset: 'Reset',
			resetDone: 'Preferences reset',
			noticeTitle: 'Your preference, your browser',
			notice:
				'The theme is remembered in this browser. The icon rail applies during this visit and only on wide screens.',
			theme: 'Theme',
			themeSubtitle: 'Saved preference, in sync with your system',
			themeLabel: 'Interface theme',
			applied: 'Applied theme',
			navigation: 'Navigation',
			navigationSubtitle: 'Choose how much room the side menu takes',
			density: 'Navigation density',
			modes: [
				{ value: false, label: 'Expanded', description: 'Shows text and icons.' },
				{ value: true, label: 'Compact', description: 'Puts the main content first.' }
			],
			palette: ['Primary', 'Secondary', 'Success', 'Warning', 'Danger', 'Info']
		},
		es: {
			title: 'Apariencia',
			subtitle: 'Prueba los temas y adapta la navegación a tu forma de explorar.',
			reset: 'Restablecer',
			resetDone: 'Preferencias restablecidas',
			noticeTitle: 'Tu preferencia, tu navegador',
			notice:
				'El tema se recuerda en este navegador. El riel de iconos se aplica durante esta visita y solo en pantallas anchas.',
			theme: 'Tema',
			themeSubtitle: 'Preferencia persistente y sincronizada con el sistema',
			themeLabel: 'Tema de la interfaz',
			applied: 'Tema aplicado',
			navigation: 'Navegación',
			navigationSubtitle: 'Elige cuánto espacio ocupa el menú lateral',
			density: 'Densidad de navegación',
			modes: [
				{ value: false, label: 'Expandida', description: 'Muestra texto e iconos.' },
				{ value: true, label: 'Compacta', description: 'Prioriza el contenido principal.' }
			],
			palette: ['Principal', 'Secundario', 'Éxito', 'Advertencia', 'Error', 'Información']
		}
	} as const;

	const PALETTE: readonly RenColor[] = [
		'primary',
		'secondary',
		'success',
		'warning',
		'danger',
		'info'
	];

	// El layout remonta la página al cambiar de idioma: el texto no necesita ser reactivo.
	const lang = currentLang();
	const t = COPY[lang];
	const themeOptions = themeChoices.map(({ value, label, icon }) => ({
		value,
		label: label[lang],
		icon
	}));

	function resetPreferences(): void {
		colorScheme.setPreference('system');
		navigationRail.rail = false;
		toaster.show({ title: t.resetDone, color: 'info' });
	}
</script>

<div class="ren-stack ren-stack--xl ren-min-width--0">
	<Heading level={1} title={t.title} description={t.subtitle} icon={Palette}>
		{#snippet actions()}
			<Button variant="border" icon={RefreshCcw} onclick={resetPreferences}>{t.reset}</Button>
		{/snippet}
	</Heading>

	<Alert color="info" title={t.noticeTitle}>{t.notice}</Alert>

	<div class="ren-grid ren-grid--columns-2 ren-grid--gap-lg">
		<Card>
			{#snippet header()}
				<Heading title={t.theme} description={t.themeSubtitle} level={2} size="md" />
			{/snippet}
			<div class="ren-stack ren-stack--lg">
				<SegmentedControl
					value={colorScheme.preference}
					options={themeOptions}
					fullWidth
					aria-label={t.themeLabel}
					onchange={setThemePreference}
				/>
				<Fact
					label={t.applied}
					value={resolvedThemeLabel(colorScheme.resolved)[lang]}
					icon={SunMoon}
				/>
				<div class="ren-flex ren-flex--wrap ren-flex--gap-sm">
					{#each PALETTE as color, index (color)}
						<Chip size="md" {color}>{t.palette[index]}</Chip>
					{/each}
				</div>
			</div>
		</Card>

		<Card>
			{#snippet header()}
				<Heading title={t.navigation} description={t.navigationSubtitle} level={2} size="md" />
			{/snippet}
			<Fieldset legend={t.density}>
				<div class="ren-stack ren-stack--sm">
					{#each t.modes as mode (mode.value)}
						<Radio
							bind:group={navigationRail.rail}
							name="navigation-rail"
							value={mode.value}
							label={mode.label}
							description={mode.description}
						/>
					{/each}
				</div>
			</Fieldset>
		</Card>
	</div>
</div>
