<script lang="ts">
	import Redo from '@lucide/svelte/icons/redo-2';
	import Undo from '@lucide/svelte/icons/undo-2';
	import { Button, Divider, SegmentedControl, Toolbar } from '@renui/svelte';

	const ALIGN = [
		{ value: 'left', label: 'Left' },
		{ value: 'center', label: 'Center' },
		{ value: 'right', label: 'Right' }
	];

	let align = $state('left');
</script>

<Toolbar title="Poster" description="Draft 3">
	<Button size="sm" variant="ghost" icon={Undo} aria-label="Undo" />
	<Button size="sm" variant="ghost" icon={Redo} aria-label="Redo" />
	<Divider orientation="vertical" />
	<SegmentedControl size="sm" options={ALIGN} bind:value={align} aria-label="Align" />
</Toolbar>
