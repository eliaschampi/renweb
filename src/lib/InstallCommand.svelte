<script lang="ts">
	import { SegmentedControl } from '@renui/svelte';
	import CodeBlock from '$lib/CodeBlock.svelte';
	import { currentLang } from '$lib/i18n';

	const MANAGERS = [
		{ value: 'bun', label: 'Bun' },
		{ value: 'pnpm', label: 'pnpm' },
		{ value: 'npm', label: 'npm' },
		{ value: 'yarn', label: 'Yarn' }
	];

	const ARIA = { en: 'Package manager', es: 'Gestor de paquetes' };

	let manager = $state<string | number>('bun');
	const command = $derived(`${manager === 'npm' ? 'npm install' : `${manager} add`} @renui/svelte`);
</script>

<div class="ren-stack ren-stack--xs ren-min-width--0">
	<div class="ren-flex">
		<SegmentedControl
			size="sm"
			bind:value={manager}
			options={MANAGERS}
			aria-label={ARIA[currentLang()]}
		/>
	</div>
	<CodeBlock code={command} label="Terminal" />
</div>
