<script lang="ts">
	import { Radio } from '@renui/svelte';

	const props = $props();

	let plan = $state('month');
</script>

<div class="ren-stack ren-stack--sm">
	<Radio bind:group={plan} value="month" label="Monthly" description="Cancel any day" {...props} />
	<Radio bind:group={plan} value="year" label="Yearly" description="Two months free" {...props} />
</div>
