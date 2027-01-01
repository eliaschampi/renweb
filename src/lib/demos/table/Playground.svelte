<script lang="ts">
	import { Table } from '@renui/svelte';

	const props: object = $props();

	const ORDERS = [
		{ id: 1, customer: 'Ana Torres', total: '$120' },
		{ id: 2, customer: 'Bruno Díaz', total: '$89' },
		{ id: 3, customer: 'Carla Ruiz', total: '$240' },
		{ id: 4, customer: 'Diego Silva', total: '$63' }
	];
</script>

<Table data={ORDERS} itemsPerPage={3} aria-label="Orders" {...props}>
	{#snippet thead()}
		<th scope="col">Customer</th>
		<th scope="col" class="ren-text--right">Total</th>
	{/snippet}
	{#snippet row({ row })}
		<td>{row.customer}</td>
		<td class="ren-text--right">{row.total}</td>
	{/snippet}
</Table>
