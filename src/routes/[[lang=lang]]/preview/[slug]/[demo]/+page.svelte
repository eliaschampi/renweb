<script lang="ts">
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<!-- Solo la demo: se ve dentro de un marco, o a ventana completa. -->
<svelte:head>
	<title>{data.name.split('/')[1]} · RenUI</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<data.Demo />
