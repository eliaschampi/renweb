<script lang="ts">
	import Play from '@lucide/svelte/icons/play';
	import Pause from '@lucide/svelte/icons/pause';
	import { Button, Progress, Slider, Toolbar, Workspace, WorkspacePanel } from '@renui/svelte';

	const CLIPS = [
		{ name: 'Harvest', seconds: 12 },
		{ name: 'Drying', seconds: 8 },
		{ name: 'Roasting', seconds: 20 }
	];
	const LENGTH = 40;

	let time = $state(6);
	let playing = $state(false);

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => (time = (time + 1) % LENGTH), 250);
		return () => clearInterval(timer);
	});
</script>

<Workspace bleed>
	{#snippet header()}
		<Toolbar title="From the farm" description="40 s" />
	{/snippet}

	<div class="scene" style:--turn={`${time * 9}deg`}></div>

	<WorkspacePanel side="bottom" title="Timeline" size={190} min={150} max={320}>
		{#snippet actions()}
			<Button
				size="sm"
				variant="filled"
				icon={playing ? Pause : Play}
				aria-label={playing ? 'Pause' : 'Play'}
				onclick={() => (playing = !playing)}
			/>
		{/snippet}
		<div class="ren-stack ren-stack--sm">
			<Slider aria-label="Time" max={LENGTH} bind:value={time} />
			<div class="clips">
				{#each CLIPS as { name, seconds } (name)}
					<div style:flex={seconds}>
						<Progress value={100} size="sm" aria-label={name} />
						<span>{name}</span>
					</div>
				{/each}
			</div>
		</div>
	</WorkspacePanel>
</Workspace>

<style>
	.scene {
		block-size: 100%;
		background: linear-gradient(
			var(--turn),
			var(--ren-color-primary),
			var(--ren-color-info),
			var(--ren-color-success)
		);
	}

	.clips {
		display: flex;
		gap: var(--ren-space-2xs);
	}
</style>
