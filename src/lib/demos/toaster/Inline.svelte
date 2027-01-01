<script lang="ts">
	import { Button, Notification } from '@renui/svelte';

	let active = $state(true);
</script>

<div class="ren-stack ren-stack--md">
	<Notification
		bind:active
		color="info"
		title="A new version is ready"
		message="Reload the page to use it."
		closable
	/>
	<div class="ren-flex">
		<Button variant="border" disabled={active} onclick={() => (active = true)}>Show it again</Button
		>
	</div>
</div>
