<script lang="ts">
	import Store from '@lucide/svelte/icons/store';
	import { asset } from '$app/paths';
	import { Avatar } from '@renui/svelte';
</script>

<div class="ren-flex ren-flex--wrap ren-align-items--center ren-flex--gap-sm">
	<Avatar name="Ana Torres" src={asset('/demo/sun.svg')} size="lg" />
	<Avatar name="Ana Torres" src="data:," size="lg" />
	<Avatar size="lg" color="info"><Store /></Avatar>
</div>
