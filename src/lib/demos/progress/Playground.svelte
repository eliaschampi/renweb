<script lang="ts">
	import { Progress } from '@renui/svelte';

	const props = $props();
</script>

<Progress label="Roasted" value={64} {...props} />
