<script lang="ts">
	import { currentLang } from '$lib/i18n';
	import type { DocPropView } from './types';

	const { props, label }: { props: DocPropView[]; label: string } = $props();

	const COPY = {
		en: { type: 'Type', byDefault: 'Default', use: 'What it does' },
		es: { type: 'Tipo', byDefault: 'Por defecto', use: 'Qué hace' }
	} as const;
	const t = $derived(COPY[currentLang()]);
</script>

<!-- Una tabla de lectura, no de registros: sin búsqueda, selección ni páginas que pida `Table`. -->
<table>
	<thead>
		<tr>
			<th scope="col">{label}</th>
			<th scope="col">{t.type}</th>
			<th scope="col">{t.byDefault}</th>
			<th scope="col">{t.use}</th>
		</tr>
	</thead>
	<tbody>
		{#each props as prop (prop.name)}
			<tr>
				<th scope="row"><code>{prop.name}</code></th>
				<td><code class="type">{prop.type}</code></td>
				<td
					>{#if prop.default}<code>{prop.default}</code>{/if}</td
				>
				<td>{prop.text}</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		inline-size: 100%;
		border-collapse: collapse;
		font-size: var(--ren-font-size-sm);
		line-height: var(--ren-line-height-snug);
	}

	th,
	td {
		padding: var(--ren-space-sm) var(--ren-space-md) var(--ren-space-sm) 0;
		border-block-end: var(--ren-border-width-thin) solid var(--ren-color-border);
		text-align: start;
		vertical-align: top;
	}

	thead th {
		color: var(--ren-color-text-muted);
		font-weight: var(--ren-font-weight-medium);
	}

	tbody th {
		color: var(--ren-color-primary);
		font-weight: var(--ren-font-weight-semibold);
	}

	code {
		font-family: var(--ren-font-family-mono);
		font-size: var(--ren-font-size-xs);
	}

	.type {
		color: var(--ren-color-text-muted);
		overflow-wrap: anywhere;
	}

	td:nth-child(2) {
		inline-size: 30%;
	}

	td:last-child {
		inline-size: 40%;
		padding-inline-end: 0;
	}

	/* Sin sitio para cuatro columnas, cada prop es un párrafo. */
	@media (width <= 48rem) {
		thead {
			display: none;
		}

		tr {
			display: grid;
			gap: var(--ren-space-2xs);
			padding-block: var(--ren-space-sm);
			border-block-end: var(--ren-border-width-thin) solid var(--ren-color-border);
		}

		th,
		td:is(:nth-child(n)) {
			inline-size: auto;
			padding: 0;
			border: 0;
		}

		td:empty {
			display: none;
		}
	}
</style>
