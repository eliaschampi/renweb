<script lang="ts">
	import Bell from '@lucide/svelte/icons/bell';
	import Clock from '@lucide/svelte/icons/clock';
	import Store from '@lucide/svelte/icons/store';
	import { tick } from 'svelte';
	import {
		Alert,
		Button,
		Card,
		Fieldset,
		Heading,
		Input,
		Select,
		Switch,
		Tabs,
		Textarea,
		TimePicker
	} from '@renui/svelte';
	import Shell from './Shell.svelte';

	const TABS = [
		{ value: 'shop', label: 'Shop', icon: Store },
		{ value: 'hours', label: 'Opening hours', icon: Clock },
		{ value: 'notices', label: 'Notices', icon: Bell }
	];
	const CURRENCIES = [
		{ value: 'USD', label: 'US dollar' },
		{ value: 'PEN', label: 'Peruvian sol' }
	];

	const SHOP = {
		name: 'Altura',
		email: 'hello@example.com',
		currency: 'USD',
		about: 'Coffee from the south of Peru, roasted every morning.'
	};

	let saved = $state(SHOP);
	let draft = $state(SHOP);
	let tried = $state(false);
	let saving = $state(false);
	let done = $state(false);

	let days = $state([
		{ name: 'Monday to Friday', open: true, from: '08:00', to: '18:00' },
		{ name: 'Saturday', open: true, from: '09:00', to: '14:00' },
		{ name: 'Sunday', open: false, from: '09:00', to: '13:00' }
	]);
	let notices = $state([
		{ label: 'A new order', on: true },
		{ label: 'A message from a customer', on: true },
		{ label: 'The summary of the week', on: false }
	]);

	const changed = $derived(JSON.stringify(draft) !== JSON.stringify(saved));
	const errors = $derived({
		name: draft.name.trim() ? undefined : 'Write the name of the shop',
		email: /^\S+@\S+\.\S+$/.test(draft.email)
			? undefined
			: 'Write an address such as you@example.com'
	});

	async function save(event: SubmitEvent & { currentTarget: HTMLFormElement }): Promise<void> {
		event.preventDefault();
		const form = event.currentTarget;
		tried = true;
		if (errors.name || errors.email) {
			await tick();
			form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
			return;
		}
		saving = true;
		setTimeout(() => {
			saved = { ...draft };
			saving = tried = false;
			done = true;
		}, 700);
	}

	function undo(): void {
		draft = { ...saved };
		tried = false;
	}
</script>

{#snippet shop()}
	<Card>
		<form class="ren-stack ren-stack--md" novalidate onsubmit={save} oninput={() => (done = false)}>
			{#if done}<Alert color="success" title="Saved" />{/if}
			<div class="ren-grid ren-grid--columns-2-lg ren-grid--gap-md">
				<Input label="Name" bind:value={draft.name} error={tried && errors.name} required />
				<Input
					label="Email"
					type="email"
					bind:value={draft.email}
					error={tried && errors.email}
					hint="Customers write to it"
					required
				/>
			</div>
			<Select label="Currency" options={CURRENCIES} bind:value={draft.currency} />
			<Textarea label="About" rows={3} maxlength={160} showCount bind:value={draft.about} />
			<div class="ren-flex ren-justify--end ren-flex--gap-sm">
				<Button variant="ghost" disabled={!changed || saving} onclick={undo}>Undo changes</Button>
				<Button type="submit" variant="filled" disabled={!changed} loading={saving}>Save</Button>
			</div>
		</form>
	</Card>
{/snippet}

{#snippet hours()}
	<Card title="Opening hours" description="The shop shows them as soon as you change them.">
		{#each days as day (day.name)}
			<Fieldset>
				<div class="day">
					<Switch label={day.name} bind:checked={day.open} />
					<TimePicker
						label="From"
						bind:value={day.from}
						max={day.to}
						step={1800}
						disabled={!day.open}
					/>
					<TimePicker
						label="To"
						bind:value={day.to}
						min={day.from}
						step={1800}
						disabled={!day.open}
					/>
				</div>
			</Fieldset>
		{/each}
	</Card>
{/snippet}

{#snippet alerts()}
	<Card title="Write to me about" description="A switch acts at once: there is nothing to save.">
		{#each notices as notice (notice.label)}
			<Switch label={notice.label} bind:checked={notice.on} />
		{/each}
	</Card>
{/snippet}

<Shell page="settings">
	<div class="ren-stack ren-stack--lg settings">
		<Heading level={1} title="Settings" description="Of the shop and of your account" />
		<Tabs
			aria-label="Settings"
			tabs={TABS.map((tab, index) => ({ ...tab, content: [shop, hours, alerts][index] }))}
		/>
	</div>
</Shell>

<style>
	.settings {
		max-inline-size: 52rem;
	}

	.day {
		display: grid;
		grid-template-columns: minmax(12rem, 1fr) repeat(2, 9rem);
		align-items: end;
		gap: var(--ren-space-md);
	}

	@media (width <= 48rem) {
		.day {
			grid-template-columns: 1fr 1fr;
		}

		.day > :global(:first-child) {
			grid-column: 1 / -1;
		}
	}
</style>
