<script lang="ts">
	import Truck from '@lucide/svelte/icons/truck';
	import {
		Button,
		Checkbox,
		Chip,
		Dialog,
		Fact,
		Facts,
		Fieldset,
		Heading,
		PageSidebar,
		Radio,
		Table,
		Toaster,
		createToaster,
		formatDate,
		formatNumber,
		type RenColor
	} from '@renui/svelte';
	import Shell from './Shell.svelte';

	type Status = 'paid' | 'pending' | 'sent';
	interface Order {
		id: number;
		customer: string;
		city: string;
		date: string;
		total: number;
		status: Status;
	}

	const STATUS: Record<Status, { label: string; color: RenColor }> = {
		paid: { label: 'Paid', color: 'info' },
		pending: { label: 'Pending', color: 'warning' },
		sent: { label: 'Sent', color: 'success' }
	};
	const STATUSES = Object.keys(STATUS) as Status[];
	const CITIES = ['Cusco', 'Lima', 'Arequipa'];
	const NAMES = ['Ana Torres', 'Bruno Díaz', 'Carla Ruiz', 'Diego Silva', 'Elena Paz'];

	let orders = $state<Order[]>(
		Array.from({ length: 24 }, (_, index) => ({
			id: 1048 - index,
			customer: NAMES[index % NAMES.length],
			city: CITIES[index % CITIES.length],
			date: `2026-09-${String(28 - index).padStart(2, '0')}`,
			total: 24 + ((index * 37) % 190),
			status: index < 3 ? 'pending' : index < 9 ? 'paid' : 'sent'
		}))
	);
	let statuses = $state<Status[]>([]);
	let city = $state('');
	let selected = $state<Order[]>([]);
	let detail = $state<Order>();
	let detailOpen = $state(false);

	const toaster = createToaster({ duration: 3000 });
	const shown = $derived(
		orders.filter(
			(order) =>
				(!statuses.length || statuses.includes(order.status)) && (!city || order.city === city)
		)
	);
	const ready = $derived(selected.filter(({ status }) => status === 'paid'));

	const money = (value: number) => formatNumber(value, { style: 'currency', currency: 'USD' });
	const toggle = (status: Status) =>
		(statuses = statuses.includes(status)
			? statuses.filter((other) => other !== status)
			: [...statuses, status]);

	function send(list: Order[]): void {
		const ids = list.map(({ id }) => id);
		for (const order of orders) if (ids.includes(order.id)) order.status = 'sent';
		selected = [];
		detailOpen = false;
		toaster.show({ title: `${ids.length} marked as sent`, color: 'success' });
	}
</script>

<Shell page="orders">
	<div class="ren-stack ren-stack--lg">
		<Heading level={1} title="Orders" description="Only a paid order can be sent.">
			{#snippet actions()}
				<Button variant="filled" icon={Truck} disabled={!ready.length} onclick={() => send(ready)}>
					Mark as sent
				</Button>
			{/snippet}
		</Heading>

		<PageSidebar title="Filters">
			{#snippet sidebar()}
				<div class="ren-stack ren-stack--lg">
					<Fieldset legend="Status">
						{#each STATUSES as status (status)}
							<Checkbox
								label={STATUS[status].label}
								checked={statuses.includes(status)}
								onchange={() => toggle(status)}
							/>
						{/each}
					</Fieldset>
					<Fieldset legend="City">
						<Radio bind:group={city} value="" label="Any city" />
						{#each CITIES as name (name)}
							<Radio bind:group={city} value={name} label={name} />
						{/each}
					</Fieldset>
				</div>
			{/snippet}

			<Table
				data={shown}
				search
				searchPlaceholder="Search customer"
				selectable
				bind:selected
				pagination
				itemsPerPage={8}
				hover
				noDataText="No order has these filters"
				onrowclick={(order) => {
					detail = order;
					detailOpen = true;
				}}
				aria-label="Orders"
			>
				{#snippet header()}
					{#each statuses as status (status)}
						<Chip closable onclose={() => toggle(status)}>{STATUS[status].label}</Chip>
					{/each}
					{#if city}<Chip closable onclose={() => (city = '')}>{city}</Chip>{/if}
				{/snippet}
				{#snippet thead()}
					<th scope="col">Order</th>
					<th scope="col">Customer</th>
					<th scope="col">Date</th>
					<th scope="col">Status</th>
					<th scope="col" class="ren-text--right">Total</th>
				{/snippet}
				{#snippet row({ row })}
					<td>{row.id}</td>
					<td class="ren-font--medium">{row.customer}</td>
					<td>{formatDate(row.date, { month: 'short', day: 'numeric' })}</td>
					<td><Chip color={STATUS[row.status].color}>{STATUS[row.status].label}</Chip></td>
					<td class="ren-text--right">{money(row.total)}</td>
				{/snippet}
			</Table>
		</PageSidebar>
	</div>
</Shell>

<Dialog bind:open={detailOpen} title={`Order ${detail?.id}`}>
	{#if detail}
		<Facts>
			<Fact label="Customer" value={detail.customer} />
			<Fact label="City" value={detail.city} />
			<Fact label="Total" value={money(detail.total)} />
			<Fact label="Status">
				<Chip color={STATUS[detail.status].color}>{STATUS[detail.status].label}</Chip>
			</Fact>
		</Facts>
	{/if}
	{#snippet footer()}
		<Button variant="ghost" onclick={() => (detailOpen = false)}>Close</Button>
		<Button
			variant="filled"
			disabled={detail?.status !== 'paid'}
			onclick={() => detail && send([detail])}>Mark as sent</Button
		>
	{/snippet}
</Dialog>
<Toaster {toaster} />
