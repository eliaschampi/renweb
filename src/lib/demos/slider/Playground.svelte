<script lang="ts">
	import { Slider } from '@renui/svelte';

	const props = $props();
</script>

<Slider label="Volume" value={40} {...props} />
