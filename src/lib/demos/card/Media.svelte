<script lang="ts">
	import { asset } from '$app/paths';
	import { Button, Card } from '@renui/svelte';

	const photo = asset('/demo/valley.svg');
</script>

<div class="ren-grid ren-grid--cards ren-grid--gap-md">
	<Card
		image={photo}
		imageAlt="A valley at sunset"
		imageHeight={140}
		eyebrow="Trips"
		title="Visit the farm"
		description="Two days in Quillabamba"
	>
		{#snippet footer()}<Button variant="border">See the dates</Button>{/snippet}
	</Card>
	<Card title="Your own picture" description="With the media snippet">
		{#snippet media()}<div class="wash"></div>{/snippet}
	</Card>
</div>

<style>
	.wash {
		block-size: 140px;
		background: linear-gradient(120deg, var(--ren-color-primary), var(--ren-color-info));
	}
</style>
