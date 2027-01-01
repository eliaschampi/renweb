<script lang="ts">
	import Users from '@lucide/svelte/icons/users';
	import { Heading } from '@renui/svelte';

	const props = $props();
</script>

<Heading
	level={2}
	title="Customers"
	description="Everyone who has bought from you"
	icon={Users}
	{...props}
/>
