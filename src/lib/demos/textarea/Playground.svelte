<script lang="ts">
	import { Textarea } from '@renui/svelte';

	const props = $props();
</script>

<Textarea label="Comment" maxlength={120} {...props} />
