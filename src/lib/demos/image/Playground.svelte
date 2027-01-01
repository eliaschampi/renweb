<script lang="ts">
	import { asset } from '$app/paths';
	import { Image } from '@renui/svelte';

	const props = $props();
</script>

<Image src={asset('/demo/valley.svg')} alt="A valley at sunset" ratio="21 / 9" {...props} />
