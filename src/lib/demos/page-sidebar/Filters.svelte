<script lang="ts">
	import Filter from '@lucide/svelte/icons/filter';
	import { Checkbox, Fieldset, Heading, PageSidebar, Table } from '@renui/svelte';

	const CUSTOMERS = [
		{ id: 1, name: 'Ana Torres', city: 'Cusco' },
		{ id: 2, name: 'Bruno Díaz', city: 'Lima' },
		{ id: 3, name: 'Carla Ruiz', city: 'Cusco' },
		{ id: 4, name: 'Diego Silva', city: 'Arequipa' }
	];
	const CITIES = ['Cusco', 'Lima', 'Arequipa'];

	let cities = $state<string[]>([]);
	const shown = $derived(
		cities.length ? CUSTOMERS.filter(({ city }) => cities.includes(city)) : CUSTOMERS
	);

	const toggle = (city: string) =>
		(cities = cities.includes(city) ? cities.filter((other) => other !== city) : [...cities, city]);
</script>

<main class="ren-container ren-padding--xl ren-stack ren-stack--lg">
	<Heading level={1} title="Customers" description="On a phone, the filters are a drawer." />

	<PageSidebar title="Filters" icon={Filter}>
		{#snippet sidebar()}
			<Fieldset legend="City">
				{#each CITIES as city (city)}
					<Checkbox label={city} checked={cities.includes(city)} onchange={() => toggle(city)} />
				{/each}
			</Fieldset>
		{/snippet}

		<Table data={shown} search searchPlaceholder="Search customer" aria-label="Customers">
			{#snippet thead()}
				<th scope="col">Name</th>
				<th scope="col">City</th>
			{/snippet}
			{#snippet row({ row })}
				<td class="ren-font--medium">{row.name}</td>
				<td>{row.city}</td>
			{/snippet}
		</Table>
	</PageSidebar>
</main>
