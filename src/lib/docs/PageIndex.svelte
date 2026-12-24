<script lang="ts">
	import { currentLang } from '$lib/i18n';

	const { entries }: { entries: { id: string; title: string }[] } = $props();

	const LABEL = { en: 'On this page', es: 'En esta página' };

	let active = $state('');

	// La franja superior de la pantalla decide qué sección se está leyendo.
	$effect(() => {
		const observer = new IntersectionObserver(
			(records) => {
				for (const record of records) if (record.isIntersecting) active = record.target.id;
			},
			{ rootMargin: '-15% 0px -75% 0px' }
		);
		for (const { id } of entries) {
			const section = document.getElementById(id);
			if (section) observer.observe(section);
		}
		return () => observer.disconnect();
	});
</script>

<nav class="index ren-stack ren-stack--2xs" aria-label={LABEL[currentLang()]}>
	<p class="ren-text--sm ren-font--semibold">{LABEL[currentLang()]}</p>
	{#each entries as { id, title } (id)}
		<a class="index__link" href={`#${id}`} aria-current={id === active ? 'location' : undefined}
			>{title}</a
		>
	{/each}
</nav>

<style>
	.index {
		position: sticky;
		inset-block-start: calc(var(--ren-sticky-top, 0px) + var(--ren-space-md));
	}

	.index__link {
		padding: var(--ren-space-3xs) var(--ren-space-xs);
		border-radius: var(--ren-radius-control);
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-sm);
		line-height: var(--ren-line-height-snug);
		text-decoration: none;
		transition: var(--ren-transition-control);
	}

	.index__link:hover {
		background: var(--ren-color-hover);
		color: var(--ren-color-text);
	}

	.index__link[aria-current] {
		background: var(--ren-tone-soft);
		color: var(--ren-tone-ink);
		font-weight: var(--ren-font-weight-semibold);
	}

	/* Mismo umbral que la columna que le reserva `DocPage`. */
	@media (max-width: 75rem) {
		nav {
			display: none;
		}
	}
</style>
