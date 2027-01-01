<script lang="ts">
	import { ToggleGroup } from '@renui/svelte';

	const props = $props();

	const STYLES = [
		{ value: 'bold', label: 'Bold' },
		{ value: 'italic', label: 'Italic' },
		{ value: 'underline', label: 'Underline' }
	];

	let styles = $state<(string | number)[]>(['bold']);
</script>

<ToggleGroup options={STYLES} aria-label="Text style" {...props} bind:value={styles} />
