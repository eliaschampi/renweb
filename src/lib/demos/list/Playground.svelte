<script lang="ts">
	import MapPin from '@lucide/svelte/icons/map-pin';
	import { List, ListItem } from '@renui/svelte';

	const props = $props();

	const CITIES = ['Cusco', 'Lima', 'Arequipa', 'Trujillo', 'Puno', 'Tacna'];
</script>

<List {...props}>
	{#each CITIES as city, index (city)}
		<ListItem title={city} icon={MapPin} selected={index === 0} />
	{/each}
</List>
