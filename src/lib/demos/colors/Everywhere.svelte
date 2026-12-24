<script lang="ts">
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import { Alert, Button, Chip, IconTile } from '@renui/svelte';
</script>

<div class="ren-stack ren-stack--md">
	<div class="ren-flex ren-flex--wrap ren-align-items--center ren-flex--gap-sm">
		<IconTile icon={CircleCheck} color="success" />
		<Chip size="md" color="success">Paid</Chip>
		<Button variant="flat" color="success">Confirm</Button>
	</div>
	<Alert color="success" title="Payment received">The receipt was sent by email.</Alert>
</div>
