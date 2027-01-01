<script lang="ts">
	import { asset } from '$app/paths';
	import { AvatarGroup } from '@renui/svelte';

	const TEAM = [
		{ name: 'Ana Torres', src: asset('/demo/sun.svg') },
		{ name: 'Bruno Díaz' },
		{ name: 'Carla Ruiz' },
		{ name: 'Diego Silva' }
	];
</script>

<div class="ren-stack ren-stack--md">
	<AvatarGroup items={TEAM} max={3} />
	<AvatarGroup items={TEAM} max={3} total={48} size="lg" color="secondary" />
</div>
