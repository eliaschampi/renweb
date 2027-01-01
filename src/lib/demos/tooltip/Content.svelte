<script lang="ts">
	import { Button, Tooltip } from '@renui/svelte';
</script>

<Tooltip delay={0} placement="right">
	<Button variant="border">Order 1048</Button>
	{#snippet content()}
		<strong>Ana Torres</strong>
		<p>Two bags of coffee, paid</p>
	{/snippet}
</Tooltip>
