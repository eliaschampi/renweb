<script lang="ts">
	import { DriveSidebar } from '@renui/svelte';
	import type { DriveMenuOption, DriveScope } from '@renui/svelte/drive';

	const GB = 1024 ** 3;

	let menu = $state<DriveMenuOption | null>(null);
	let scope = $state<DriveScope>('shared');
</script>

<DriveSidebar
	currentScope={scope}
	onscopechange={(value) => (scope = value)}
	selectedMenu={menu}
	onmenuselect={(value) => (menu = value)}
	storageInfo={{ used: 1.7 * GB, total: 2 * GB, percentage: 85 }}
/>
