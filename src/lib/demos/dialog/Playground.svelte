<script lang="ts">
	import { Button, Dialog } from '@renui/svelte';

	const props = $props();

	let open = $state(false);
</script>

<Button variant="filled" onclick={() => (open = true)}>Open dialog</Button>

<Dialog title="Delete this order?" {...props} bind:open>
	<p>Close this with the button, the Escape key or the backdrop.</p>
	{#snippet footer()}
		<Button variant="border" onclick={() => (open = false)}>Keep it</Button>
	{/snippet}
</Dialog>
