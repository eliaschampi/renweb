<script lang="ts">
	import Maximize from '@lucide/svelte/icons/maximize-2';
	import Monitor from '@lucide/svelte/icons/monitor';
	import Smartphone from '@lucide/svelte/icons/smartphone';
	import Tablet from '@lucide/svelte/icons/tablet';
	import { Button, SegmentedControl } from '@renui/svelte';
	import { currentLang, link, type SitePath } from '$lib/i18n';

	interface Props {
		/** Dirección de la pantalla, bajo `/preview`. */
		path: SitePath;
		title: string;
		/** Una imagen viva de la pantalla: sin controles y sin foco. */
		still?: boolean;
	}

	const { path, title, still = false }: Props = $props();

	const COPY = {
		en: {
			device: 'Screen size',
			desktop: 'Desktop',
			tablet: 'Tablet',
			phone: 'Phone',
			open: 'Full screen'
		},
		es: {
			device: 'Tamaño de pantalla',
			desktop: 'Escritorio',
			tablet: 'Tableta',
			phone: 'Móvil',
			open: 'Pantalla completa'
		}
	} as const;
	/** Ancho de ventana de cada dispositivo. El escritorio crece con el hueco y nunca baja de ahí. */
	const WIDTH = { desktop: 1180, tablet: 768, phone: 390 } as const;
	const HEIGHT = 780;

	type Device = keyof typeof WIDTH;

	const t = $derived(COPY[currentLang()]);
	const DEVICES = $derived([
		{ value: 'desktop', icon: Monitor, ariaLabel: t.desktop },
		{ value: 'tablet', icon: Tablet, ariaLabel: t.tablet },
		{ value: 'phone', icon: Smartphone, ariaLabel: t.phone }
	]);

	let room = $state(0);
	let chosen = $state<Device>();

	// En un móvil se abre como móvil: un escritorio reducido a un tercio no se lee.
	const device = $derived<Device>(
		chosen ?? (room > 0 && room < 640 && !still ? 'phone' : 'desktop')
	);
	const width = $derived(
		device === 'desktop' ? Math.max(room, WIDTH.desktop) : Math.min(WIDTH[device], room || Infinity)
	);
	const scale = $derived(room ? Math.min(1, room / width) : 1);
</script>

<div class={['frame', still && 'frame--still']}>
	{#if !still}
		<div class="frame__bar">
			<SegmentedControl
				size="sm"
				options={DEVICES}
				value={device}
				onchange={(value) => (chosen = value as Device)}
				aria-label={t.device}
			/>
			<Button
				size="sm"
				variant="ghost"
				color="secondary"
				icon={Maximize}
				href={link(path)}
				target="_blank"
			>
				{t.open}
			</Button>
		</div>
	{/if}
	<div class="frame__room" bind:clientWidth={room} style:block-size="{HEIGHT * scale}px">
		<iframe
			src={link(path)}
			{title}
			loading="lazy"
			inert={still}
			style:inline-size="{width}px"
			style:block-size="{HEIGHT}px"
			style:scale
		></iframe>
	</div>
</div>

<style>
	.frame__bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--ren-space-sm);
		padding: var(--ren-space-xs) var(--ren-space-sm);
		background: var(--ren-color-surface);
		border-block-end: var(--ren-border-width-thin) solid var(--ren-color-border);
	}

	.frame__room {
		display: grid;
		justify-content: center;
		justify-items: center;
		overflow: clip;
		background: var(--ren-color-surface-inset);
	}

	iframe {
		display: block;
		border: 0;
		transform-origin: top center;
	}

	.frame--still iframe {
		pointer-events: none;
	}
</style>
