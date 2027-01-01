<script lang="ts">
	import DocPage from '$lib/docs/DocPage.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<!-- Cada documento monta sus demos desde cero. -->
{#key data.path}
	<DocPage path={data.path} doc={data.doc} demos={data.demos} playground={data.playground} />
{/key}
