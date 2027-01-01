import Monitor from '@lucide/svelte/icons/monitor';
import Moon from '@lucide/svelte/icons/moon';
import Sun from '@lucide/svelte/icons/sun';
import type { IconComponent } from '@renui/svelte';
import {
	createColorScheme,
	type ColorSchemeOptions,
	type ColorSchemePreference
} from '@renui/svelte/color-scheme';
import type { Text } from '$lib/i18n';

/** Un único objeto para el script previo al pintado y el controlador (GUIDE §3). */
export const colorSchemeOptions = {
	storageKey: 'renweb-color-scheme',
	defaultPreference: 'system'
} satisfies ColorSchemeOptions;

export const colorScheme = createColorScheme(colorSchemeOptions);

export const themeChoices: readonly {
	value: ColorSchemePreference;
	label: Text;
	icon: IconComponent;
}[] = [
	{ value: 'system', label: { en: 'System', es: 'Sistema' }, icon: Monitor },
	{ value: 'light', label: { en: 'Light', es: 'Claro' }, icon: Sun },
	{ value: 'dark', label: { en: 'Dark', es: 'Oscuro' }, icon: Moon }
];
