<script lang="ts">
	import Banknote from '@lucide/svelte/icons/banknote';
	import Flame from '@lucide/svelte/icons/flame';
	import Receipt from '@lucide/svelte/icons/receipt';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import {
		Button,
		Card,
		Chip,
		DashboardChart,
		DashboardDonutChart,
		Heading,
		List,
		ListItem,
		Progress,
		SegmentedControl,
		StatCard,
		formatNumber
	} from '@renui/svelte';
	import Shell from './Shell.svelte';

	const PERIODS = [
		{ value: 'week', label: 'Week' },
		{ value: 'month', label: 'Month' }
	];
	const SALES = {
		week: {
			labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			now: [820, 760, 910, 1040, 1380, 1720, 1190],
			before: [790, 810, 840, 900, 1210, 1560, 1100],
			orders: [212, 189]
		},
		month: {
			labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
			now: [6400, 7150, 6900, 7820],
			before: [6900, 6800, 7300, 7600],
			orders: [803, 822]
		}
	};
	const CHANNELS = [
		{ key: 'shop', label: 'Online shop', share: 0.46, color: 'primary' as const },
		{ key: 'cafes', label: 'Cafes', share: 0.34, color: 'secondary' as const },
		{ key: 'plans', label: 'Subscriptions', share: 0.2, color: 'info' as const }
	];

	let period = $state('week');
	let batches = $state([
		{ coffee: 'Cusco, washed', kilos: 24, roasted: 24 },
		{ coffee: 'Puno, honey', kilos: 18, roasted: 12 },
		{ coffee: 'House blend', kilos: 32, roasted: 0 }
	]);

	const sum = (values: number[]) => values.reduce((all, value) => all + value, 0);

	const sales = $derived(SALES[period as keyof typeof SALES]);
	const total = $derived(sum(sales.now));
	const totalBefore = $derived(sum(sales.before));
	const [orders, ordersBefore] = $derived(sales.orders);

	const money = (value: number, maximumFractionDigits = 0) =>
		formatNumber(value, { style: 'currency', currency: 'USD', maximumFractionDigits });
	function change(now: number, before: number): string {
		const share = formatNumber(now / before - 1, { style: 'percent', signDisplay: 'always' });
		return `${share} on the period before`;
	}
	const points = (values: number[]) =>
		values.map((value, index) => ({ key: sales.labels[index], label: sales.labels[index], value }));
</script>

<Shell page="dashboard">
	<div class="ren-stack ren-stack--lg">
		<Heading level={1} title="Good morning, Ana" description="This is how Altura is doing.">
			{#snippet actions()}
				<SegmentedControl options={PERIODS} bind:value={period} aria-label="Period" />
			{/snippet}
		</Heading>

		<div class="ren-grid ren-grid--cards ren-grid--gap-md">
			<StatCard
				title="Sales"
				value={money(total)}
				description={change(total, totalBefore)}
				icon={Banknote}
				href="./orders"
			/>
			<StatCard
				title="Orders"
				value={orders}
				description={change(orders, ordersBefore)}
				icon={ShoppingBag}
				color="secondary"
				href="./orders"
			/>
			<StatCard
				title="Average order"
				value={money(total / orders, 2)}
				description={change(total / orders, totalBefore / ordersBefore)}
				icon={Receipt}
				color="info"
			/>
		</div>

		<div class="ren-grid ren-grid--aside ren-grid--gap-md">
			<Card title="Sales" description="Against the period before">
				<DashboardChart
					aria-label="Sales"
					valueFormat="currency"
					series={[
						{ key: 'now', label: 'This period', color: 'primary', data: points(sales.now) },
						{ key: 'before', label: 'Before', color: 'secondary', data: points(sales.before) }
					]}
				/>
			</Card>
			<Card title="Where it came from">
				<DashboardDonutChart
					aria-label="Sales by channel"
					valueFormat="currency"
					centerLabel="Sales"
					centerValue={money(total)}
					data={CHANNELS.map(({ share, ...channel }) => ({ ...channel, value: total * share }))}
				/>
			</Card>
		</div>

		<Card title="To roast today" icon={Flame}>
			<List>
				{#each batches as batch (batch.coffee)}
					{const ready = $derived(batch.roasted === batch.kilos)}
					<ListItem title={batch.coffee} description={`${batch.roasted} of ${batch.kilos} kg`}>
						{#snippet trailing()}
							<div class="batch">
								<Progress
									value={(batch.roasted / batch.kilos) * 100}
									color={ready ? 'success' : 'primary'}
									size="sm"
									aria-label={batch.coffee}
								/>
							</div>
							{#if ready}
								<Chip color="success">Ready</Chip>
							{:else}
								<Button
									size="sm"
									variant="border"
									onclick={() => (batch.roasted = Math.min(batch.roasted + 12, batch.kilos))}
								>
									Roast 12 kg
								</Button>
							{/if}
						{/snippet}
					</ListItem>
				{/each}
			</List>
		</Card>
	</div>
</Shell>

<style>
	.batch {
		inline-size: clamp(0rem, 20vw, 14rem);
	}

	@media (width <= 48rem) {
		.batch {
			display: none;
		}
	}
</style>
