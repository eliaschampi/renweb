<script lang="ts">
	import { Card, SegmentedControl, Select, ToggleGroup } from '@renui/svelte';
	import type { Component } from 'svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import { currentLang } from '$lib/i18n';
	import type { ControlValue, PlayControl } from './types';

	interface Props {
		/** El fichero de la demo; lo elegido sustituye a su `{...props}`. */
		code: string;
		controls: PlayControl[];
		demo: Component<Record<string, unknown>>;
		bare?: boolean;
	}

	const { code, controls, demo: Demo, bare = false }: Props = $props();

	const COPY = { en: { flags: 'On or off' }, es: { flags: 'Sí o no' } } as const;
	const t = $derived(COPY[currentLang()]);

	/** Solo lo que difiere del valor por defecto: es lo que habría que escribir. */
	let chosen = $state<Record<string, ControlValue>>({});

	const choices = $derived(controls.filter(({ options }) => options));
	const flags = $derived(controls.filter(({ options }) => !options));
	const isOn = (flag: PlayControl) => (chosen[flag.name] ?? flag.default) === true;

	const attributes = $derived(
		Object.entries(chosen).map(([name, value]) => {
			if (value === true) return name;
			return typeof value === 'string' ? `${name}="${value}"` : `${name}={${value}}`;
		})
	);
	const written = $derived(
		code.replace(/(\s+)\{\.\.\.props\}/, (_, space: string) =>
			attributes.map((attribute) => space + attribute).join('')
		)
	);

	function choose(control: PlayControl, value: ControlValue | undefined): void {
		if (
			value === undefined ||
			value === (control.default ?? (control.options ? undefined : false))
		) {
			delete chosen[control.name];
		} else chosen[control.name] = value;
	}
</script>

<div class="playground">
	<div class="playground__stage stage">
		{#if bare}<Demo {...chosen} />{:else}<Card spaced={false}><Demo {...chosen} /></Card>{/if}
	</div>

	<div class="playground__controls">
		{#each choices as control (control.name)}
			{const options = $derived(control.options ?? [])}
			{const value = $derived(chosen[control.name] ?? control.default)}
			<code id={`play-${control.name}`}>{control.name}</code>
			<div>
				{#if options.length > 6}
					<Select
						size="sm"
						width="12rem"
						options={options.map((option) => ({ value: option, label: String(option) }))}
						value={value as string | number}
						onchange={(next) => choose(control, next as string | number)}
						aria-label={control.name}
					/>
				{:else}
					<SegmentedControl
						size="sm"
						options={options.map((option) => ({ value: option, label: String(option) }))}
						value={value as string | number}
						onchange={(next) => choose(control, next)}
						aria-label={control.name}
					/>
				{/if}
			</div>
		{/each}
		{#if flags.length}
			<span>{t.flags}</span>
			<div>
				<ToggleGroup
					size="sm"
					options={flags.map(({ name }) => ({ value: name, label: name }))}
					value={flags.filter(isOn).map(({ name }) => name)}
					onchange={(on) => {
						for (const flag of flags) choose(flag, on.includes(flag.name));
					}}
					aria-label={t.flags}
				/>
			</div>
		{/if}
	</div>

	<CodeBlock code={written} label="Playground.svelte" />
</div>

<style>
	/* La demo, sus controles y su código son una sola pieza. */
	.playground {
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-surface-radius);
		overflow: clip;
	}

	.playground__stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-content: center;
		min-block-size: 12rem;
		padding: clamp(var(--ren-space-md), 4vw, var(--ren-space-2xl));
	}

	.playground__controls {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: var(--ren-space-sm) var(--ren-space-lg);
		padding: var(--ren-space-md);
		border-block: var(--ren-border-width-thin) solid var(--ren-color-border);
		font-size: var(--ren-font-size-sm);
	}

	.playground > :global(.code) {
		border: 0;
		border-radius: 0;
	}

	@media (width <= 48rem) {
		.playground__controls {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--ren-space-2xs);
		}

		.playground__controls > div {
			margin-block-end: var(--ren-space-xs);
		}
	}
</style>
