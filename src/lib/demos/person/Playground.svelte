<script lang="ts">
	import { Person } from '@renui/svelte';

	const props = $props();
</script>

<Person name="Ana Torres" description="ana@example.com" {...props} />
