<script lang="ts">
	import Upload from '@lucide/svelte/icons/upload';
	import { Button, DriveFileUploader } from '@renui/svelte';

	let open = $state(false);
	let uploaded = $state(0);

	// It stands for your request: it reports its progress and rejects when it fails.
	async function upload(file: File, report: (percent: number) => void): Promise<void> {
		for (const percent of [25, 50, 75, 100]) {
			await new Promise((done) => setTimeout(done, 300));
			report(percent);
		}
	}
</script>

<div class="ren-flex ren-align-items--center ren-flex--gap-md">
	<Button variant="filled" icon={Upload} onclick={() => (open = true)}>Upload</Button>
	<span class="ren-text--muted">{uploaded}</span>
</div>

<DriveFileUploader
	bind:open
	onupload={upload}
	oncomplete={(summary) => {
		uploaded += summary.uploaded;
	}}
/>
