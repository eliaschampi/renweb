<script lang="ts">
	import { ErrorState } from '@renui/svelte';
	import { page } from '$app/state';
	import { link } from '$lib/i18n';
</script>

<svelte:head><title>{page.status} · RenUI</title></svelte:head>

<ErrorState status={page.status} homeHref={link('/')} />
