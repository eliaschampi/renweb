<script lang="ts">
	import { Input } from '@renui/svelte';

	const props = $props();
</script>

<Input label="Email" value="ana@example.com" hint="We send the receipt to it" {...props} />
