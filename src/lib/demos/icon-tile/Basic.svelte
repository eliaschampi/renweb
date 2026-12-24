<script lang="ts">
	import Bell from '@lucide/svelte/icons/bell';
	import { IconTile } from '@renui/svelte';
</script>

<div class="ren-flex ren-flex--wrap ren-align-items--center ren-flex--gap-sm">
	<IconTile icon={Bell} size="sm" />
	<IconTile icon={Bell} color="success" />
	<IconTile icon={Bell} color="warning" size="lg" />
	<IconTile icon={Bell} color="danger" size="xl" />
</div>
