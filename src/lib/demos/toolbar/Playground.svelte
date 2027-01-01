<script lang="ts">
	import Redo from '@lucide/svelte/icons/redo-2';
	import Undo from '@lucide/svelte/icons/undo-2';
	import { Button, Toolbar } from '@renui/svelte';

	const props = $props();
</script>

<Toolbar aria-label="History" {...props}>
	<Button size="sm" variant="ghost" icon={Undo} aria-label="Undo" />
	<Button size="sm" variant="ghost" icon={Redo} aria-label="Redo" />
</Toolbar>
