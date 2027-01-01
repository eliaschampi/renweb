<script lang="ts">
	import ArchiveRestore from '@lucide/svelte/icons/archive-restore';
	import Grid from '@lucide/svelte/icons/layout-grid';
	import ListIcon from '@lucide/svelte/icons/list';
	import FolderOpen from '@lucide/svelte/icons/folder-open';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import Upload from '@lucide/svelte/icons/upload';
	import {
		Button,
		Context,
		ContextItem,
		DriveFileGrid,
		DriveFileList,
		DriveFileUploader,
		DriveSidebar,
		EmptyState,
		Heading,
		PageSidebar,
		SegmentedControl
	} from '@renui/svelte';
	import { detectFileType, type DriveFileItem, type DriveMenuOption } from '@renui/svelte/drive';
	import Shell from './Shell.svelte';

	const MB = 1024 ** 2;
	const TOTAL = 2048 * MB;
	const VIEWS = [
		{ value: 'grid', icon: Grid, ariaLabel: 'Grid' },
		{ value: 'list', icon: ListIcon, ariaLabel: 'List' }
	];

	const item = (
		name: string,
		type: DriveFileItem['type'],
		size: number,
		parent: string | null = null
	): DriveFileItem => ({
		code: name,
		scope: 'shared',
		name,
		type,
		size,
		mime_type: null,
		parent_code: parent,
		user_code: 'ana',
		deleted_at: null,
		created_at: '2026-09-02T09:00:00Z',
		updated_at: '2026-09-20T15:30:00Z'
	});

	let files = $state([
		item('Labels', 'dir', 0),
		item('Farms', 'dir', 0),
		item('Price list.pdf', 'doc', 0.4 * MB),
		item('How we roast.mp4', 'vid', 182 * MB),
		item('Brand.zip', 'zip', 64 * MB),
		item('Label, Cusco.pdf', 'doc', 1.2 * MB, 'Labels'),
		item('Label, Puno.pdf', 'doc', 1.1 * MB, 'Labels'),
		item('Interview, Quillabamba.mp3', 'aud', 28 * MB, 'Farms')
	]);
	let view = $state('grid');
	let menu = $state<DriveMenuOption | null>(null);
	let folder = $state<string | null>(null);
	let selected = $state<string[]>([]);
	let uploading = $state(false);
	let options = $state<Context>();

	const inTrash = $derived(menu?.value === 'trash');
	const shown = $derived.by(() => {
		if (inTrash) return files.filter((file) => file.deleted_at);
		const kept = files.filter((file) => !file.deleted_at);
		if (menu?.value === 'heavy') return kept.toSorted((a, b) => b.size - a.size).slice(0, 4);
		if (menu) return kept.filter((file) => file.type !== 'dir');
		return kept.filter((file) => file.parent_code === folder);
	});
	const used = $derived(files.reduce((sum, { size }) => sum + size, 0));
	const View = $derived(view === 'grid' ? DriveFileGrid : DriveFileList);

	function visit(place: DriveMenuOption | null, parent: string | null = null): void {
		menu = place;
		folder = parent;
		selected = [];
	}

	/** To the trash, or back from it. */
	function move(codes: string[]): void {
		const date = inTrash ? null : new Date().toISOString();
		for (const file of files) if (codes.includes(file.code)) file.deleted_at = date;
		selected = [];
	}

	async function upload(file: File, report: (percent: number) => void): Promise<void> {
		for (const percent of [20, 60, 100]) {
			await new Promise((done) => setTimeout(done, 250));
			report(percent);
		}
		files.push(item(file.name, detectFileType(file.type), file.size, folder));
	}
</script>

<Shell page="files">
	<div class="ren-stack ren-stack--lg">
		<Heading level={1} title={folder ?? menu?.name ?? 'Files'} description="Shared with the team">
			{#snippet actions()}
				{#if folder || menu}
					<Button variant="border" onclick={() => visit(null)}>All files</Button>
				{/if}
				<SegmentedControl options={VIEWS} bind:value={view} aria-label="View" />
				<Button variant="filled" icon={Upload} onclick={() => (uploading = true)}>Upload</Button>
			{/snippet}
		</Heading>

		<PageSidebar title="Places">
			{#snippet sidebar()}
				<DriveSidebar
					selectedMenu={menu}
					onmenuselect={visit}
					storageInfo={{ used, total: TOTAL, percentage: Math.round((used / TOTAL) * 100) }}
				/>
			{/snippet}

			{#if shown.length}
				<View
					files={shown}
					selectedFiles={selected}
					isTrash={inTrash}
					onfileclick={(file) => (selected = [file.code])}
					onfiledblclick={(file) => file.type === 'dir' && visit(null, file.code)}
					onfilecontextmenu={(event, file) => {
						selected = [file.code];
						options?.open(event);
					}}
				/>
			{:else}
				<EmptyState
					icon={FolderOpen}
					title={inTrash ? 'The trash is empty' : 'This folder is empty'}
				/>
			{/if}
		</PageSidebar>
	</div>
</Shell>

<Context bind:this={options}>
	{#if inTrash}
		<ContextItem icon={ArchiveRestore} title="Restore" onclick={() => move(selected)} />
	{:else}
		<ContextItem
			icon={Trash2}
			title="Move to trash"
			color="danger"
			onclick={() => move(selected)}
		/>
	{/if}
</Context>
<DriveFileUploader bind:open={uploading} onupload={upload} />
