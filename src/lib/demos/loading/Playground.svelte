<script lang="ts">
	import { Loading } from '@renui/svelte';

	const props = $props();
</script>

<Loading text="Loading orders" {...props} />
