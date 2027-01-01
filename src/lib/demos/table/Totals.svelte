<script lang="ts">
	import { Table, formatNumber } from '@renui/svelte';

	const SALES = [
		{ id: 1, region: 'North', orders: 42, total: 1280 },
		{ id: 2, region: 'South', orders: 28, total: 910 },
		{ id: 3, region: 'East', orders: 35, total: 1075 }
	];

	let region = $state('');
	const money = (value: number) => formatNumber(value, { style: 'currency', currency: 'USD' });
</script>

<div class="ren-stack ren-stack--sm">
	<Table
		data={SALES}
		compact
		stripe
		hover
		onrowclick={(row) => (region = row.region)}
		aria-label="Sales by region"
	>
		{#snippet thead()}
			<th scope="col">Region</th>
			<th scope="col" class="ren-text--right">Orders</th>
			<th scope="col" class="ren-text--right">Total</th>
		{/snippet}
		{#snippet row({ row })}
			<td>{row.region}</td>
			<td class="ren-text--right">{row.orders}</td>
			<td class="ren-text--right">{money(row.total)}</td>
		{/snippet}
		{#snippet tfoot()}
			<td>Total</td>
			<td class="ren-text--right">{SALES.reduce((sum, { orders }) => sum + orders, 0)}</td>
			<td class="ren-text--right">{money(SALES.reduce((sum, { total }) => sum + total, 0))}</td>
		{/snippet}
	</Table>
	<p class="ren-text--muted">{region || 'Press a row'}</p>
</div>
