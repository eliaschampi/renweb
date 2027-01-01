<script lang="ts">
	import { DriveFileGrid, DriveFileList, SegmentedControl } from '@renui/svelte';
	import type { DriveFileItem } from '@renui/svelte/drive';

	const VIEWS = [
		{ value: 'grid', label: 'Grid' },
		{ value: 'list', label: 'List' }
	];
	const file = (name: string, type: DriveFileItem['type'], size: number): DriveFileItem => ({
		code: name,
		scope: 'shared',
		name,
		type,
		size,
		mime_type: null,
		parent_code: null,
		user_code: 'ana',
		deleted_at: null,
		created_at: '2026-09-02T09:00:00Z',
		updated_at: '2026-09-20T15:30:00Z'
	});
	const FILES = [
		file('Contracts', 'dir', 0),
		file('Price list.pdf', 'doc', 420_000),
		file('Launch.mp4', 'vid', 48_000_000),
		file('Brand.zip', 'zip', 12_500_000)
	];

	let view = $state('grid');
	let selected = $state<string[]>([]);
	const View = $derived(view === 'grid' ? DriveFileGrid : DriveFileList);
</script>

<div class="ren-stack ren-stack--md">
	<SegmentedControl options={VIEWS} bind:value={view} size="sm" aria-label="View" />
	<View files={FILES} selectedFiles={selected} onfileclick={({ code }) => (selected = [code])} />
</div>
