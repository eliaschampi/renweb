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

	let tool = $state('move');
	let layers = $state(true);
	let opacity = $state(80);
</script>

<Workspace>
	{#snippet header()}
		<Toolbar title="Poster" description="Draft 3" />
		<Toolbar aria-label="Panels">
			<Button size="sm" variant="ghost" pressed={layers} onclick={() => (layers = !layers)}>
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

	<WorkspacePanel side="start" title="Layers" bind:open={layers}>
		<List>
			<ListItem title="Headline" selected />
			<ListItem title="Background" />
		</List>
	</WorkspacePanel>
	<canvas></canvas>
	<WorkspacePanel side="end" title="Design">
		<Slider label="Opacity" bind:value={opacity} />
	</WorkspacePanel>
</Workspace>
