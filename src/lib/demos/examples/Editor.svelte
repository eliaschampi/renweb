<script lang="ts">
	import Circle from '@lucide/svelte/icons/circle';
	import Mountain from '@lucide/svelte/icons/mountain';
	import MousePointer2 from '@lucide/svelte/icons/mouse-pointer-2';
	import Redo from '@lucide/svelte/icons/redo-2';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import Type from '@lucide/svelte/icons/type';
	import Undo from '@lucide/svelte/icons/undo-2';
	import {
		Button,
		Divider,
		EmptyState,
		Input,
		List,
		ListItem,
		SegmentedControl,
		Slider,
		Toolbar,
		Workspace,
		WorkspacePanel,
		formatNumber
	} from '@renui/svelte';

	type Kind = 'text' | 'circle' | 'peak';
	interface Layer {
		id: number;
		kind: Kind;
		text: string;
		x: number;
		y: number;
		size: number;
		ink: string;
	}

	const ICONS = { text: Type, circle: Circle, peak: Mountain };
	const NAMES = { text: 'Text', circle: 'Circle', peak: 'Mountain' };
	const TOOLS = [
		{ value: 'move', icon: MousePointer2, ariaLabel: 'Move' },
		{ value: 'text', icon: Type, ariaLabel: 'Add text' },
		{ value: 'circle', icon: Circle, ariaLabel: 'Add a circle' },
		{ value: 'peak', icon: Mountain, ariaLabel: 'Add a mountain' }
	];
	const INKS = [
		{ value: '#2b1a12', label: 'Dark' },
		{ value: '#c2542d', label: 'Clay' },
		{ value: '#f6ead9', label: 'Cream' }
	];
	const STEPS: Record<string, [number, number]> = {
		ArrowLeft: [-1, 0],
		ArrowRight: [1, 0],
		ArrowUp: [0, -1],
		ArrowDown: [0, 1]
	};

	let layers = $state<Layer[]>([
		{ id: 1, kind: 'peak', text: '', x: 150, y: 170, size: 110, ink: '#c2542d' },
		{ id: 2, kind: 'circle', text: '', x: 208, y: 92, size: 22, ink: '#c2542d' },
		{ id: 3, kind: 'text', text: 'ALTURA', x: 150, y: 290, size: 44, ink: '#2b1a12' },
		{ id: 4, kind: 'text', text: 'Cusco, 1,900 m', x: 150, y: 330, size: 18, ink: '#2b1a12' }
	]);
	let chosen = $state<number | undefined>(3);
	let tool = $state('move');
	let zoom = $state(100);
	let showLayers = $state(true);
	let showDesign = $state(true);
	let past = $state.raw<Layer[][]>([]);
	let future = $state.raw<Layer[][]>([]);
	let grip: { x: number; y: number } | undefined;

	const layer = $derived(layers.find(({ id }) => id === chosen));

	/** Keeps the drawing as it is, to come back to it. */
	function remember(): void {
		past = [...past, $state.snapshot(layers)];
		future = [];
	}

	function travel(from: Layer[][], to: Layer[][]): [Layer[][], Layer[][]] {
		const now = $state.snapshot(layers);
		layers = from.at(-1) ?? now;
		return [from.slice(0, -1), [...to, now]];
	}
	const undo = () => past.length && ([past, future] = travel(past, future));
	const redo = () => future.length && ([future, past] = travel(future, past));

	function remove(): void {
		remember();
		layers = layers.filter(({ id }) => id !== chosen);
	}

	/** Where the pointer is, in the units of the drawing. */
	function pointAt(event: PointerEvent & { currentTarget: SVGElement }): DOMPoint {
		const svg = event.currentTarget.closest('svg') ?? (event.currentTarget as SVGSVGElement);
		return new DOMPoint(event.clientX, event.clientY).matrixTransform(
			svg.getScreenCTM()?.inverse()
		);
	}

	function draw(event: PointerEvent & { currentTarget: SVGElement }): void {
		if (tool === 'move') return;
		const { x, y } = pointAt(event);
		const id = Math.max(0, ...layers.map((other) => other.id)) + 1;
		remember();
		layers.push({ id, kind: tool as Kind, text: 'Text', x, y, size: 40, ink: '#2b1a12' });
		chosen = id;
		tool = 'move';
	}

	function grab(event: PointerEvent & { currentTarget: SVGElement }, target: Layer): void {
		if (tool !== 'move') return;
		const { x, y } = pointAt(event);
		chosen = target.id;
		grip = { x: x - target.x, y: y - target.y };
		event.currentTarget.setPointerCapture(event.pointerId);
		remember();
	}

	function drag(event: PointerEvent & { currentTarget: SVGElement }, target: Layer): void {
		if (!grip) return;
		const { x, y } = pointAt(event);
		target.x = x - grip.x;
		target.y = y - grip.y;
	}

	function onkeydown(event: KeyboardEvent): void {
		if ((event.target as Element).closest('input, button, [role="toolbar"], [role="separator"]'))
			return;
		const step = STEPS[event.key];
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
			if (event.shiftKey) redo();
			else undo();
		} else if (layer && step) {
			if (!event.repeat) remember();
			layer.x += step[0] * (event.shiftKey ? 10 : 1);
			layer.y += step[1] * (event.shiftKey ? 10 : 1);
		} else if (layer && (event.key === 'Delete' || event.key === 'Backspace')) remove();
		else return;
		event.preventDefault();
	}
</script>

<svelte:window {onkeydown} />

<Workspace>
	{#snippet header()}
		<Toolbar title="Label, Cusco" description="250 g bag" />
		<Toolbar aria-label="History">
			<Button
				size="sm"
				variant="ghost"
				icon={Undo}
				aria-label="Undo"
				disabled={!past.length}
				onclick={undo}
			/>
			<Button
				size="sm"
				variant="ghost"
				icon={Redo}
				aria-label="Redo"
				disabled={!future.length}
				onclick={redo}
			/>
		</Toolbar>
		<Toolbar aria-label="Panels">
			<Button
				size="sm"
				variant="ghost"
				pressed={showLayers}
				onclick={() => (showLayers = !showLayers)}
			>
				Layers
			</Button>
			<Button
				size="sm"
				variant="ghost"
				pressed={showDesign}
				onclick={() => (showDesign = !showDesign)}
			>
				Design
			</Button>
			<Divider orientation="vertical" />
			<Button size="sm" variant="border" href="./dashboard">Close</Button>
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
		<span>{layer ? `${Math.round(layer.x)}, ${Math.round(layer.y)}` : 'Nothing chosen'}</span>
		<span>{formatNumber(zoom / 100, { style: 'percent' })}</span>
	{/snippet}

	<WorkspacePanel side="start" title="Layers" bind:open={showLayers} size={220}>
		<List size="sm">
			{#each layers.toReversed() as { id, kind, text } (id)}
				<ListItem
					icon={ICONS[kind]}
					title={text || NAMES[kind]}
					selected={id === chosen}
					onclick={() => (chosen = id)}
				/>
			{/each}
		</List>
	</WorkspacePanel>

	<div class="stage">
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<svg
			viewBox="0 0 300 400"
			style:inline-size={`min(${zoom * 3}px, ${zoom}%)`}
			style:cursor={tool === 'move' ? undefined : 'crosshair'}
			aria-label="Label"
			onpointerdown={draw}
		>
			<rect width="300" height="400" fill="#f6ead9" />
			{#each layers as item (item.id)}
				<g
					class={{ chosen: item.id === chosen }}
					transform={`translate(${item.x} ${item.y})`}
					fill={item.ink}
					onpointerdown={(event) => grab(event, item)}
					onpointermove={(event) => drag(event, item)}
					onpointerup={() => (grip = undefined)}
				>
					{#if item.kind === 'text'}
						<text font-size={item.size} text-anchor="middle">{item.text}</text>
					{:else if item.kind === 'circle'}
						<circle r={item.size} />
					{:else}
						<path transform={`scale(${item.size / 100})`} d="m-100 60 70-120 42 60 30-40 58 100z" />
					{/if}
				</g>
			{/each}
		</svg>
	</div>

	<WorkspacePanel side="end" title="Design" bind:open={showDesign} size={250}>
		{#if layer}
			<div class="ren-stack ren-stack--md">
				{#if layer.kind === 'text'}
					<Input label="Text" bind:value={layer.text} onfocus={remember} />
				{/if}
				<Slider label="Size" min={8} max={160} bind:value={layer.size} />
				<SegmentedControl
					options={INKS}
					bind:value={layer.ink}
					size="sm"
					fullWidth
					aria-label="Ink"
				/>
				<Button variant="border" color="danger" icon={Trash2} onclick={remove}>Delete</Button>
				<Divider />
				<Slider label="Zoom" min={50} max={200} step={10} bind:value={zoom} />
			</div>
		{:else}
			<EmptyState title="Nothing chosen" description="Press something on the label." />
		{/if}
	</WorkspacePanel>
</Workspace>

<style>
	.stage {
		display: grid;
		place-items: safe center;
		block-size: 100%;
		padding: var(--ren-space-lg);
		overflow: auto;
	}

	svg {
		block-size: auto;
		border-radius: var(--ren-radius-panel);
		box-shadow: var(--ren-shadow-lg);
		user-select: none;
	}

	g {
		cursor: move;
		font-weight: 700;
		touch-action: none;
	}

	.chosen {
		outline: 2px solid var(--ren-color-primary);
		outline-offset: 4px;
	}
</style>
