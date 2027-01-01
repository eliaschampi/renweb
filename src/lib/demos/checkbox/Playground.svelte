<script lang="ts">
	import { Checkbox } from '@renui/svelte';

	const props = $props();
</script>

<Checkbox label="Send me the receipt" {...props} />
