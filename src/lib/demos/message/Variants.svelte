<script lang="ts">
	import { Avatar, Button, Message, MessageList } from '@renui/svelte';
</script>

<div style:block-size="24rem">
	<MessageList aria-label="Conversation" busy>
		<Message name="Ana Torres" time="10:02">
			{#snippet avatar()}<Avatar name="Ana Torres" size="sm" />{/snippet}
			<span>Is the report ready?</span>
		</Message>
		<Message grouped>I need it before noon.</Message>
		<Message align="end" time="10:03">Yes, I just sent it.</Message>
		<Message variant="outline" color="warning" name="Assistant" time="10:04">
			<span>Two orders have no address.</span>
			{#snippet footer()}<Button size="sm" variant="ghost">See the orders</Button>{/snippet}
		</Message>
		<Message variant="ghost">Ana Torres closed the order.</Message>
	</MessageList>
</div>
