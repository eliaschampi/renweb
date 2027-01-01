<script lang="ts">
	import Send from '@lucide/svelte/icons/send';
	import {
		Avatar,
		Button,
		Card,
		Chip,
		Input,
		List,
		ListItem,
		Message,
		MessageList,
		PageSidebar,
		Person,
		StatusIndicator,
		formatDate
	} from '@renui/svelte';
	import Shell from './Shell.svelte';

	interface Line {
		text: string;
		time: string;
		mine?: boolean;
	}

	let chats = $state<{ name: string; online: boolean; unread: number; lines: Line[] }[]>([
		{
			name: 'Bruno Díaz',
			online: true,
			unread: 0,
			lines: [
				{ text: 'Hello! Is the washed Cusco back?', time: '10:02' },
				{ text: 'Yes, we roasted it this morning.', time: '10:05', mine: true },
				{ text: 'Great. Two bags, whole beans, please.', time: '10:06' }
			]
		},
		{
			name: 'Carla Ruiz',
			online: true,
			unread: 2,
			lines: [
				{ text: 'The grinder arrived, thank you!', time: '09:40' },
				{ text: 'Which setting do you use for a filter?', time: '09:41' }
			]
		},
		{
			name: 'Diego Silva',
			online: false,
			unread: 0,
			lines: [{ text: 'Can I change my plan to every two weeks?', time: '08:15' }]
		}
	]);
	let chosen = $state(0);
	let listOpen = $state(false);
	let text = $state('');
	let typing = $state(false);

	const chat = $derived(chats[chosen]);
	const now = () => formatDate(new Date(), { hour: '2-digit', minute: '2-digit', hour12: false });

	function choose(index: number): void {
		chosen = index;
		chats[index].unread = 0;
		listOpen = false;
	}

	function send(event: SubmitEvent): void {
		event.preventDefault();
		if (!text.trim()) return;
		const { lines } = chat;
		lines.push({ text: text.trim(), time: now(), mine: true });
		text = '';
		typing = true;
		setTimeout(() => {
			typing = false;
			lines.push({ text: 'Perfect, thank you!', time: now() });
		}, 1400);
	}
</script>

<Shell page="inbox">
	<h1 class="ren-sr-only">Inbox</h1>
	<PageSidebar title="Conversations" bind:open={listOpen}>
		{#snippet sidebar()}
			<List>
				{#each chats as { name, online, unread, lines }, index (name)}
					<ListItem
						title={name}
						description={lines.at(-1)?.text}
						selected={index === chosen}
						onclick={() => choose(index)}
					>
						{#snippet leading()}<Avatar {name} color={online ? 'primary' : 'secondary'} />{/snippet}
						{#snippet trailing()}
							{#if unread}<Chip size="sm" color="primary">{unread}</Chip>{/if}
						{/snippet}
					</ListItem>
				{/each}
			</List>
		{/snippet}

		<Card>
			<div class="chat">
				<Person name={chat.name} description={chat.online ? 'Online' : 'Away'}>
					{#snippet trailing()}
						<StatusIndicator status={chat.online ? 'success' : 'inactive'} pulse={chat.online} />
					{/snippet}
				</Person>
				<MessageList aria-label="Conversation" busy={typing}>
					{#each chat.lines as { text: words, time, mine }, index (index)}
						<Message
							align={mine ? 'end' : 'start'}
							variant={mine ? 'filled' : undefined}
							grouped={index > 0 && chat.lines[index - 1].mine === mine}
							{time}>{words}</Message
						>
					{/each}
				</MessageList>
				<form class="ren-flex ren-flex--gap-sm" onsubmit={send}>
					<div class="chat__text">
						<Input
							bind:value={text}
							placeholder="Write a message"
							aria-label="Message"
							autocomplete="off"
						/>
					</div>
					<Button
						type="submit"
						variant="filled"
						icon={Send}
						disabled={!text.trim()}
						aria-label="Send"
					/>
				</form>
			</div>
		</Card>
	</PageSidebar>
</Shell>

<style>
	/* The chat fills the window, and only its messages scroll. */
	.chat {
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--ren-space-md);
		block-size: calc(100dvh - var(--ren-sticky-top) - 8rem);
		min-block-size: 20rem;
	}

	.chat__text {
		flex: 1;
	}

	@media (width <= 64rem) {
		.chat {
			block-size: calc(100dvh - var(--ren-sticky-top) - 12rem);
		}
	}
</style>
