<script lang="ts">
	import { Alert, FileUpload } from '@renui/svelte';

	let problem = $state('');

	const check = (file: File) =>
		file.name.includes(' ') ? 'The name of the file cannot have spaces' : null;
</script>

<div class="ren-stack ren-stack--md">
	<FileUpload
		accept=".pdf"
		placeholderText="Drop the invoice here"
		hintText="A PDF with no spaces in its name"
		validateFile={check}
		oninvalid={(message) => (problem = message)}
		onchange={() => (problem = '')}
	/>
	{#if problem}<Alert color="danger" title={problem} />{/if}
</div>
