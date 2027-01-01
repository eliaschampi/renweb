<script lang="ts">
	import { Message } from '@renui/svelte';

	const props = $props();
</script>

<Message name="Ana Torres" time="10:02" {...props}>Is the report ready?</Message>
