<script lang="ts">
	import { currentLang } from '$lib/i18n';

	const { entries }: { entries: { id: string; title: string }[] } = $props();

	const LABEL = { en: 'On this page', es: 'En esta página' };

	let active = $state('');

	// La franja superior de la pantalla decide qué sección se está leyendo.
	$effect(() => {
		const observer = new IntersectionObserver(
			(records) => {
				for (const { isIntersecting, target, boundingClientRect } of records) {
					if (isIntersecting) active = target.id;
					// Salió por debajo: se volvió por encima de ella, quizá hasta la cabecera.
					else if (target.id === active && boundingClientRect.top > 0) active = '';
				}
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

<nav class="index ren-stack ren-scrollbar" aria-label={LABEL[currentLang()]}>
	<p class="ren-text--sm ren-font--semibold" style:margin-block-end="var(--ren-space-xs)">
		{LABEL[currentLang()]}
	</p>
	{#each entries as { id, title } (id)}
		<a class="index__link" href={`#${id}`} aria-current={id === active ? 'location' : undefined}
			>{title}</a
		>
	{/each}
</nav>

<style>
	.index {
		gap: 0;
		position: sticky;
		inset-block-start: calc(var(--ren-sticky-top, 0px) + var(--ren-space-2xl));
		align-self: start;
		max-block-size: calc(100dvh - var(--ren-sticky-top, 0px) - var(--ren-space-4xl));
		overflow-y: auto;
	}

	.index__link {
		padding: var(--ren-space-2xs) var(--ren-space-sm);
		border-inline-start: 2px solid var(--ren-color-border);
		color: var(--ren-color-text-muted);
		font-size: var(--ren-font-size-sm);
		line-height: var(--ren-line-height-snug);
		text-decoration: none;
	}

	.index__link:hover {
		color: var(--ren-color-text);
	}

	.index__link[aria-current] {
		border-color: var(--ren-color-primary);
		color: var(--ren-color-text);
		font-weight: var(--ren-font-weight-medium);
	}

	/* Mismo umbral que la columna que le reserva `DocPage`. */
	@media (width <= 80rem) {
		.index {
			display: none;
		}
	}
</style>
