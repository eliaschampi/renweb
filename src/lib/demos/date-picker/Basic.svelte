<script lang="ts">
	import { DatePicker } from '@renui/svelte';

	let due = $state('');
</script>

<DatePicker bind:value={due} label="Due date" hint="The value is a YYYY-MM-DD string." />
