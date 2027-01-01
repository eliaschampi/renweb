<script lang="ts">
	import Mail from '@lucide/svelte/icons/mail';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Pencil from '@lucide/svelte/icons/pencil';
	import Phone from '@lucide/svelte/icons/phone';
	import Send from '@lucide/svelte/icons/send';
	import {
		Button,
		Card,
		Chip,
		Dialog,
		EmptyState,
		Fact,
		Facts,
		Input,
		List,
		ListItem,
		Person,
		Table,
		Tabs,
		Textarea,
		formatNumber
	} from '@renui/svelte';
	import Shell from './Shell.svelte';

	const ORDERS = [
		{ id: 1048, coffee: 'Cusco, washed', total: 42 },
		{ id: 1031, coffee: 'House blend', total: 28 },
		{ id: 1006, coffee: 'Puno, honey', total: 36 }
	];
	const TABS = [
		{ value: 'orders', label: 'Orders' },
		{ value: 'notes', label: 'Notes' }
	];

	const CUSTOMER = {
		name: 'Bruno Díaz',
		email: 'bruno@example.com',
		phone: '+51 900 000 000',
		city: 'Cusco'
	};

	let customer = $state(CUSTOMER);
	let notes = $state(['Prefers whole beans. Ask before changing the roast.']);
	let note = $state('');
	let tab = $state('orders');

	let editing = $state(false);
	let draft = $state(CUSTOMER);
	let form = $state<HTMLFormElement>();

	const money = (value: number) => formatNumber(value, { style: 'currency', currency: 'USD' });

	function edit(): void {
		draft = { ...customer };
		editing = true;
	}

	function save(event: SubmitEvent): void {
		event.preventDefault();
		customer = { ...draft };
		editing = false;
	}

	function addNote(event: SubmitEvent): void {
		event.preventDefault();
		if (!note.trim()) return;
		notes = [note.trim(), ...notes];
		note = '';
	}
</script>

<Shell page="customer">
	<div class="ren-grid ren-grid--aside ren-grid--gap-lg">
		<aside class="ren-stack ren-stack--md">
			<h1 class="ren-sr-only">{customer.name}</h1>
			<Card lit>
				<Person name={customer.name} description="Customer since 2023" size="xl" />
				<Facts min="100%">
					<Fact icon={Mail} label="Email" value={customer.email} />
					<Fact icon={Phone} label="Phone" value={customer.phone} />
					<Fact icon={MapPin} label="City" value={customer.city} />
				</Facts>
				{#snippet footer()}
					<div class="ren-flex ren-flex--wrap ren-flex--gap-sm">
						<Button variant="filled" icon={Send} href="./inbox">Write</Button>
						<Button variant="border" icon={Pencil} onclick={edit}>Edit</Button>
					</div>
				{/snippet}
			</Card>
		</aside>

		<section class="ren-stack ren-stack--md">
			<Tabs tabs={TABS} bind:value={tab} aria-label="Customer" />
			{#if tab === 'orders'}
				<Table data={ORDERS} aria-label="Orders">
					{#snippet thead()}
						<th scope="col">Order</th>
						<th scope="col">Coffee</th>
						<th scope="col" class="ren-text--right">Total</th>
					{/snippet}
					{#snippet row({ row })}
						<td>{row.id}</td>
						<td class="ren-font--medium">{row.coffee}</td>
						<td class="ren-text--right">{money(row.total)}</td>
					{/snippet}
					{#snippet tfoot()}
						<td colspan="2">Total</td>
						<td class="ren-text--right ren-font--semibold">
							{money(ORDERS.reduce((sum, { total }) => sum + total, 0))}
						</td>
					{/snippet}
				</Table>
			{:else}
				<Card>
					<form class="ren-stack ren-stack--sm" onsubmit={addNote}>
						<Textarea
							label="New note"
							hint="Only your team reads it"
							rows={2}
							maxlength={200}
							showCount
							bind:value={note}
						/>
						<div class="ren-flex ren-justify--end">
							<Button type="submit" variant="border" disabled={!note.trim()}>Add note</Button>
						</div>
					</form>
					<List>
						{#each notes as text, index (text)}
							<ListItem title={text} description="Ana Torres">
								{#snippet trailing()}
									{#if index === 0}<Chip size="sm">Latest</Chip>{/if}
									<Button
										size="sm"
										variant="ghost"
										color="danger"
										onclick={() => (notes = notes.filter((other) => other !== text))}
									>
										Delete
									</Button>
								{/snippet}
							</ListItem>
						{:else}
							<EmptyState title="No notes yet" />
						{/each}
					</List>
				</Card>
			{/if}
		</section>
	</div>
</Shell>

<Dialog bind:open={editing} title="Edit customer">
	<form bind:this={form} class="ren-stack ren-stack--md" onsubmit={save}>
		<Input label="Full name" bind:value={draft.name} required />
		<Input label="Email" type="email" bind:value={draft.email} required />
		<div class="ren-grid ren-grid--columns-2-lg ren-grid--gap-md">
			<Input label="Phone" type="tel" bind:value={draft.phone} />
			<Input label="City" bind:value={draft.city} />
		</div>
	</form>
	{#snippet footer()}
		<Button variant="ghost" onclick={() => (editing = false)}>Cancel</Button>
		<Button variant="filled" onclick={() => form?.requestSubmit()}>Save</Button>
	{/snippet}
</Dialog>
