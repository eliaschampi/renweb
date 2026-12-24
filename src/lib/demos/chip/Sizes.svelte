<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { Chip } from '@renui/svelte';
</script>

<div class="ren-flex ren-flex--wrap ren-align-items--center ren-flex--gap-xs">
	<Chip color="success">Small</Chip>
	<Chip size="md" color="success">Medium</Chip>
	<Chip color="success" icon={Check}>Paid</Chip>
	<Chip size="md" color="success" icon={Check}>Shipped</Chip>
</div>
