<script lang="ts">
	import Coffee from '@lucide/svelte/icons/coffee';
	import Eye from '@lucide/svelte/icons/eye';
	import EyeOff from '@lucide/svelte/icons/eye-off';
	import Lock from '@lucide/svelte/icons/lock';
	import Mail from '@lucide/svelte/icons/mail';
	import { Alert, Button, Card, Checkbox, Divider, IconTile, Input } from '@renui/svelte';

	let email = $state('');
	let password = $state('');
	let visible = $state(false);
	let wait = $state<'password' | 'link'>();
	let result = $state<'refused' | 'link'>();

	// It stands for your server, which accepts nobody here.
	function signIn(event: SubmitEvent): void {
		event.preventDefault();
		wait = 'password';
		result = undefined;
		setTimeout(() => {
			wait = undefined;
			result = 'refused';
			password = '';
		}, 900);
	}

	function sendLink(): void {
		wait = 'link';
		result = undefined;
		setTimeout(() => {
			wait = undefined;
			result = 'link';
		}, 900);
	}
</script>

<main class="ren-centered-layout">
	<div class="ren-centered-card ren-stack ren-stack--lg">
		<div class="ren-flex ren-align-items--center ren-flex--gap-sm">
			<IconTile icon={Coffee} />
			<strong class="ren-text--xl">Altura</strong>
		</div>

		<Card title="Sign in" description="With the account of your roastery" level={1}>
			<form class="ren-stack ren-stack--md" onsubmit={signIn}>
				{#if result === 'refused'}
					<Alert color="danger" title="The email or the password is wrong">
						Try again, or ask for a link by email.
					</Alert>
				{:else if result === 'link'}
					<Alert color="success" title="Look at your email">The link works for ten minutes.</Alert>
				{/if}
				<Input
					label="Email"
					type="email"
					icon={Mail}
					autocomplete="username"
					bind:value={email}
					required
				/>
				<Input
					label="Password"
					type={visible ? 'text' : 'password'}
					icon={Lock}
					autocomplete="current-password"
					bind:value={password}
					actionIcon={visible ? EyeOff : Eye}
					actionLabel={visible ? 'Hide the password' : 'Show the password'}
					onactionclick={() => (visible = !visible)}
					required
				/>
				<Checkbox label="Keep me signed in on this computer" />
				<Button type="submit" variant="filled" loading={wait === 'password'} disabled={!!wait}>
					Sign in
				</Button>
				<Divider label="or" />
				<Button
					variant="border"
					loading={wait === 'link'}
					disabled={!!wait || !email.includes('@')}
					onclick={sendLink}
				>
					Send me a link
				</Button>
			</form>
		</Card>
	</div>
</main>
