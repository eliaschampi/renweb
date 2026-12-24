<script lang="ts">
	import { Chip, Person } from '@renui/svelte';
</script>

<div class="ren-stack ren-stack--md">
	<Person name="Ana Torres" description="ana@example.com" />
	<Person name="Bruno Díaz" description="Sales" color="secondary">
		{#snippet trailing()}
			<Chip color="success">Active</Chip>
		{/snippet}
	</Person>
</div>
