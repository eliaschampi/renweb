<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Copy from '@lucide/svelte/icons/copy';
	import { Button, Icon } from '@renui/svelte';
	import { highlight } from '$lib/highlight';
	import { currentLang } from '$lib/i18n';

	interface Props {
		code: string;
		/** Nombre visible del bloque; también nombra la región desplazable. */
		label: string;
	}

	const { code, label }: Props = $props();

	const COPY = {
		en: { copy: 'Copy', copied: 'Copied', failed: 'Select it and copy by hand' },
		es: { copy: 'Copiar', copied: 'Copiado', failed: 'Selecciónalo y cópialo a mano' }
	} as const;
	/** Más largo que esto empieza plegado: la página se recorre viendo demos, no código. */
	const LONG = 18;

	const t = $derived(COPY[currentLang()]);
	const text = $derived(code.trimEnd());
	const long = $derived(text.split('\n').length > LONG);

	let outcome = $state<'copied' | 'failed'>();
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy(): Promise<void> {
		outcome = await navigator.clipboard.writeText(text).then(
			() => 'copied' as const,
			() => 'failed' as const
		);
		clearTimeout(timer);
		timer = setTimeout(() => (outcome = undefined), 2000);
	}
</script>

{#snippet body()}
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (La región desplazable necesita foco para desplazarse con teclado.) -->
	<pre role="region" tabindex="0" aria-label={label}><code>{@html highlight(text)}</code></pre>
{/snippet}

<div class="code">
	{#if long}
		<details>
			<summary class="code__name">
				<Icon icon={ChevronDown} size="sm" />
				{label}
			</summary>
			{@render body()}
		</details>
	{:else}
		<p class="code__name">{label}</p>
		{@render body()}
	{/if}
	<span class="code__copy">
		<Button
			variant="ghost"
			color="secondary"
			size="sm"
			icon={outcome === 'copied' ? Check : Copy}
			aria-label={`${outcome ? t[outcome] : t.copy}: ${label}`}
			onclick={copy}
		>
			{outcome ? t[outcome] : t.copy}
		</Button>
	</span>
</div>

<style>
	/* La biblioteca no ofrece un bloque de código. */
	.code {
		position: relative;
		min-inline-size: 0;
		background: var(--ren-color-surface-inset);
		border: var(--ren-border-width-thin) solid var(--ren-color-border);
		border-radius: var(--ren-radius-panel);
	}

	.code__name {
		display: flex;
		align-items: center;
		gap: var(--ren-space-2xs);
		min-block-size: var(--ren-control-height-md);
		padding-inline: var(--ren-space-md) 8rem;
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-sm);
		font-weight: var(--ren-font-weight-medium);
	}

	summary {
		border-radius: inherit;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:hover {
		color: var(--ren-color-text);
	}

	details:not([open]) > summary :global(.ren-icon) {
		rotate: -90deg;
	}

	.code__copy {
		position: absolute;
		inset: var(--ren-space-2xs) var(--ren-space-2xs) auto auto;
	}

	pre {
		padding: 0 var(--ren-space-md) var(--ren-space-md);
		overflow-x: auto;
		font-family: var(--ren-font-family-mono);
		font-size: var(--ren-font-size-sm);
		line-height: var(--ren-line-height-relaxed);
		tab-size: 2;
	}

	/* `.ren-text--{color}` usa el color de marca crudo, que no alcanza AA sobre el pozo en claro;
	   la tinta del tono conserva el matiz con contraste de lectura en ambos temas. */
	code :global(.ren-tone) {
		color: var(--ren-tone-ink);
	}
</style>
