<script lang="ts">
	import Bell from '@lucide/svelte/icons/bell';
	import { Button, Card, Chip, IconTile, Progress, SegmentedControl, Switch } from '@renui/svelte';

	const BRANDS = [
		{ value: 'oklch(54% 0.19 292)', label: 'Lavender' },
		{ value: 'oklch(47% 0.185 345)', label: 'Raspberry' },
		{ value: 'oklch(70% 0.185 48)', label: 'Orange' },
		{ value: 'oklch(45% 0.11 165)', label: 'Forest' }
	];

	let seed = $state<string | number>(BRANDS[1].value);
</script>

<div class="ren-stack ren-stack--md">
	<SegmentedControl options={BRANDS} bind:value={seed} aria-label="Brand color" />

	<div class="ren-grid ren-grid--columns-2 ren-grid--gap-md">
		{#each ['light', 'dark'] as theme (theme)}
			<div class="brand" data-theme={theme} style:--ren-brand-primary={seed}>
				<Card lit title="Roast of the day" description="Cusco, 1,900 m">
					{#snippet actions()}<IconTile icon={Bell} size="sm" />{/snippet}
					<Progress value={64} showLabel label="Roasted" />
					<Switch checked label="Tell me when it is ready" />
					<div class="ren-flex ren-flex--wrap ren-align-items--center ren-flex--gap-xs">
						<Button variant="filled">Buy</Button>
						<Button variant="flat">Share</Button>
						<Chip color="success">In stock</Chip>
					</div>
				</Card>
			</div>
		{/each}
	</div>
</div>

<style>
	.brand {
		padding: var(--ren-space-md);
		background: var(--ren-ambient), var(--ren-color-canvas);
		border-radius: var(--ren-radius-panel);
	}
</style>
