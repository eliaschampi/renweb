<script lang="ts">
	import MousePointer2 from '@lucide/svelte/icons/mouse-pointer-2';
	import Square from '@lucide/svelte/icons/square';
	import {
		Button,
		List,
		ListItem,
		SegmentedControl,
		Slider,
		Toolbar,
		Workspace,
		WorkspacePanel
	} from '@renui/svelte';

	const TOOLS = [
		{ value: 'move', icon: MousePointer2, ariaLabel: 'Move' },
		{ value: 'shape', icon: Square, ariaLabel: 'Shape' }
	];
	const LAYERS = ['Headline', 'Background'];

	let tool = $state('move');
	let layer = $state(LAYERS[0]);
	let layersOpen = $state(true);
	let opacity = $state(80);
</script>

<Workspace>
	{#snippet header()}
		<Toolbar title="Poster" description="Draft 3" />
		<Toolbar aria-label="Panels">
			<Button
				size="sm"
				variant="ghost"
				pressed={layersOpen}
				onclick={() => (layersOpen = !layersOpen)}
			>
				Layers
			</Button>
		</Toolbar>
	{/snippet}
	{#snippet tools()}
		<Toolbar orientation="vertical" aria-label="Tools">
			<SegmentedControl
				orientation="vertical"
				options={TOOLS}
				bind:value={tool}
				aria-label="Tool"
			/>
		</Toolbar>
	{/snippet}
	{#snippet status()}
		<span>{layer}</span>
		<span>{opacity}%</span>
	{/snippet}

	<WorkspacePanel side="start" title="Layers" bind:open={layersOpen}>
		<List>
			{#each LAYERS as name (name)}
				<ListItem title={name} selected={name === layer} onclick={() => (layer = name)} />
			{/each}
		</List>
	</WorkspacePanel>
	<div class="canvas">
		<div class="poster" style:opacity={opacity / 100}></div>
	</div>
	<WorkspacePanel side="end" title="Design">
		<Slider label="Opacity" bind:value={opacity} />
	</WorkspacePanel>
</Workspace>

<style>
	.canvas {
		display: grid;
		place-items: center;
		block-size: 100%;
	}

	.poster {
		inline-size: min(60%, 18rem);
		aspect-ratio: 3 / 4;
		background: linear-gradient(160deg, var(--ren-color-primary), var(--ren-color-secondary));
		border-radius: var(--ren-radius-panel);
	}
</style>
