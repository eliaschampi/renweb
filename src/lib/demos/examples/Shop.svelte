<script lang="ts">
	import Coffee from '@lucide/svelte/icons/coffee';
	import ShoppingCart from '@lucide/svelte/icons/shopping-cart';
	import {
		Button,
		Card,
		Chip,
		Dialog,
		EmptyState,
		IconTile,
		List,
		ListItem,
		NumberInput,
		TagOption,
		formatNumber
	} from '@renui/svelte';

	const COFFEES = [
		{ name: 'Cusco, washed', notes: 'Orange, panela, black tea', price: 14, hue: 45, left: 12 },
		{ name: 'Puno, honey', notes: 'Peach, honey, cacao', price: 16, hue: 90, left: 4 },
		{ name: 'House blend', notes: 'Chocolate, hazelnut', price: 11, hue: 330, left: 40 },
		{ name: 'Cajamarca, natural', notes: 'Strawberry, red wine', price: 18, hue: 15, left: 0 },
		{ name: 'San Martín, washed', notes: 'Caramel, green apple', price: 13, hue: 145, left: 22 },
		{ name: 'Decaf', notes: 'Cacao, toffee', price: 12, hue: 240, left: 9 }
	];
	const SIZES = [
		{ value: 250, label: '250 g', times: 1 },
		{ value: 1000, label: '1 kg', times: 3.6 }
	];

	let sizes = $state(COFFEES.map(() => 0));
	let cart = $state<{ key: string; name: string; size: string; price: number; count: number }[]>(
		[]
	);
	let open = $state(false);
	let paid = $state(false);

	const count = $derived(cart.reduce((sum, line) => sum + line.count, 0));
	const total = $derived(cart.reduce((sum, line) => sum + line.count * line.price, 0));
	const money = (value: number) => formatNumber(value, { style: 'currency', currency: 'USD' });
	const priceOf = (index: number) => COFFEES[index].price * SIZES[sizes[index]].times;

	function add(index: number): void {
		const { name } = COFFEES[index];
		const { label: size } = SIZES[sizes[index]];
		const line = cart.find(({ key }) => key === `${name} ${size}`);
		if (line) line.count += 1;
		else cart.push({ key: `${name} ${size}`, name, size, price: priceOf(index), count: 1 });
		paid = false;
	}
</script>

{#snippet bag(hue: number)}
	<svg viewBox="0 0 240 150" style:--hue={hue} aria-hidden="true">
		<rect class="wall" width="240" height="150" />
		<path class="bag" d="M82 26h76l6 14v96a8 8 0 0 1-8 8H84a8 8 0 0 1-8-8V40z" />
		<path class="fold" d="M82 26h76l6 14H76z" />
		<path class="peak" d="m92 112 20-34 12 17 9-12 15 29z" />
		<circle class="peak" cx="140" cy="66" r="6" />
	</svg>
{/snippet}

<header>
	<div class="ren-flex ren-align-items--center ren-flex--gap-sm">
		<IconTile icon={Coffee} size="sm" />
		<strong class="ren-text--lg">Altura</strong>
	</div>
	<Button variant="border" icon={ShoppingCart} onclick={() => (open = true)}>
		<span>Cart</span>
		{count ? money(total) : ''}
	</Button>
</header>

<main class="ren-stack ren-stack--xl">
	<div class="ren-stack ren-stack--xs">
		<h1>Roasted this morning</h1>
		<p class="ren-text--xl">Coffee from the south of Peru. It leaves Cusco the same day.</p>
	</div>

	<div class="ren-grid ren-grid--cards ren-grid--gap-lg">
		{#each COFFEES as coffee, index (coffee.name)}
			<Card title={coffee.name} description={coffee.notes} level={2}>
				{#snippet media()}{@render bag(coffee.hue)}{/snippet}
				{#snippet actions()}
					{#if !coffee.left}<Chip>Sold out</Chip>
					{:else if coffee.left < 5}<Chip color="warning">Last bags</Chip>{/if}
				{/snippet}
				<div class="ren-flex ren-flex--gap-xs">
					{#each SIZES as { value, label }, size (value)}
						<TagOption
							{label}
							selected={sizes[index] === size}
							disabled={!coffee.left}
							onclick={() => (sizes[index] = size)}
						/>
					{/each}
				</div>
				{#snippet footer()}
					<div class="ren-flex ren-justify--between ren-align-items--center">
						<strong class="ren-text--xl">{money(priceOf(index))}</strong>
						<Button variant="filled" disabled={!coffee.left} onclick={() => add(index)}>
							Add to cart
						</Button>
					</div>
				{/snippet}
			</Card>
		{/each}
	</div>
</main>

<Dialog bind:open title="Your cart">
	{#if paid}
		<EmptyState
			icon={Coffee}
			color="success"
			title="Thank you"
			description="This shop is a demo: nobody was charged."
		/>
	{:else}
		<List>
			{#each cart as line (line.key)}
				<ListItem title={line.name} description={`${line.size}, ${money(line.price)}`}>
					{#snippet trailing()}
						<div class="count">
							<NumberInput
								size="sm"
								min={0}
								max={20}
								bind:value={line.count}
								onchange={(value) => value || (cart = cart.filter(({ key }) => key !== line.key))}
								aria-label={line.name}
							/>
						</div>
					{/snippet}
				</ListItem>
			{:else}
				<EmptyState icon={ShoppingCart} title="Your cart is empty" />
			{/each}
		</List>
	{/if}
	{#snippet footer()}
		<strong class="ren-text--xl total">{money(total)}</strong>
		<Button
			variant="filled"
			disabled={!count}
			onclick={() => {
				cart = [];
				paid = true;
			}}>Pay</Button
		>
	{/snippet}
</Dialog>

<style>
	header,
	main {
		max-inline-size: 72rem;
		margin-inline: auto;
		padding: var(--ren-space-lg);
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	h1 {
		font-size: clamp(2rem, 6vw, 3.5rem);
		line-height: 1.05;
		letter-spacing: -0.03em;
	}

	svg {
		display: block;
		inline-size: 100%;
	}

	.wall {
		fill: oklch(90% 0.05 var(--hue));
	}

	.bag {
		fill: oklch(52% 0.11 var(--hue));
	}

	.fold {
		fill: oklch(42% 0.1 var(--hue));
	}

	.peak {
		fill: oklch(93% 0.05 var(--hue));
	}

	.count {
		inline-size: 8rem;
	}

	.total {
		margin-inline-end: auto;
	}
</style>
