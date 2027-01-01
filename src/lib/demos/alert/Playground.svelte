<script lang="ts">
	import { Alert } from '@renui/svelte';

	const props = $props();
</script>

<Alert title="Stock is low" {...props}>Order more beans this week.</Alert>
