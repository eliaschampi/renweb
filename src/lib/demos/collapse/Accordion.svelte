<script lang="ts">
	import { Collapse } from '@renui/svelte';

	const QUESTIONS = [
		{ title: 'How long does it take?', text: 'Two days in Cusco, four elsewhere.' },
		{ title: 'Can I cancel at any time?', text: 'Yes, from your account.' },
		{ title: 'What is included?', text: 'Everything in the plan.' }
	];
</script>

<div class="ren-stack ren-stack--xs">
	{#each QUESTIONS as { title, text } (title)}
		<Collapse {title} name="questions"><p>{text}</p></Collapse>
	{/each}
</div>
