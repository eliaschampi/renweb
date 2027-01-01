<script lang="ts">
	import { Button, Card, Input } from '@renui/svelte';
</script>

<div class="ren-grid ren-grid--columns-2 ren-grid--gap-md">
	<Card title="Theme of the page">
		<Input label="Email" type="email" />
		<Button variant="border">Subscribe</Button>
	</Card>
	<div class="night" data-theme="dark">
		<Card title="Always dark">
			<Input label="Email" type="email" />
			<Button variant="border">Subscribe</Button>
		</Card>
	</div>
</div>

<style>
	.night {
		background: var(--ren-color-canvas);
		border-radius: var(--ren-surface-radius);
	}
</style>
