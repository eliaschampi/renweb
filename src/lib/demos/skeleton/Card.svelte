<script lang="ts">
	import { Card, Skeleton } from '@renui/svelte';
</script>

<Card>
	<Skeleton shape="rect" height="9rem" />
	<Skeleton width="45%" />
	<Skeleton lines={2} />
</Card>
