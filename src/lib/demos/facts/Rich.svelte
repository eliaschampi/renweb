<script lang="ts">
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import { Chip, Fact, Facts } from '@renui/svelte';

	let active = $state(true);
</script>

<Facts>
	<Fact
		icon={CircleCheck}
		color={active ? 'success' : 'secondary'}
		label="Status"
		onclick={() => (active = !active)}
		aria-label="Toggle status"
	>
		<Chip color={active ? 'success' : 'secondary'}>{active ? 'Active' : 'Cancelled'}</Chip>
	</Fact>
</Facts>
