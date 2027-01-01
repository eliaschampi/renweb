<script lang="ts">
	import { Pagination } from '@renui/svelte';

	const props = $props();

	let page = $state(5);
</script>

<Pagination pages={12} {...props} bind:page />
