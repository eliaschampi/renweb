<script lang="ts">
	import { asset } from '$app/paths';
	import { AvatarPicker, Person } from '@renui/svelte';

	const PICTURES = [
		{ value: 'sun', label: 'Sunset', src: asset('/demo/sun.svg') },
		{ value: 'peak', label: 'Mountain', src: asset('/demo/peak.svg') },
		{ value: 'leaf', label: 'Leaf', src: asset('/demo/leaf.svg') }
	];

	let picture = $state('sun');
	const src = $derived(PICTURES.find(({ value }) => value === picture)?.src);
</script>

<div class="ren-stack ren-stack--md">
	<Person name="Ana Torres" description="This is how the team sees you" {src} size="lg" />
	<AvatarPicker options={PICTURES} bind:value={picture} aria-label="Your picture" />
</div>
