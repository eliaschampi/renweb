<script lang="ts">
	import { Button, Toaster, createToaster } from '@renui/svelte';

	const props = $props();

	const toaster = createToaster({ duration: 3000 });
</script>

<Button variant="filled" onclick={() => toaster.show({ title: 'Saved', color: 'success' })}
	>Save</Button
>

<Toaster {toaster} {...props} />
