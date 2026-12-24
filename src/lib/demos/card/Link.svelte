<script lang="ts">
	import BookOpen from '@lucide/svelte/icons/book-open';
	import { Card } from '@renui/svelte';

	let started = $state(false);
</script>

<div class="ren-grid ren-grid--cards ren-grid--gap-md">
	<Card
		href="https://svelte.dev/docs"
		title="Documentation"
		description="Read the guide"
		icon={BookOpen}
	/>
	<Card
		title={started ? 'Report started' : 'New report'}
		description="Start from a template"
		onclick={() => (started = true)}
	/>
</div>
