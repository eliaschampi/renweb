import { on } from 'svelte/events';
import type { Text } from '$lib/i18n';

const KEY = 'renweb-brand';

export const BRANDS = [
	{ value: 'lavender', label: { en: 'Lavender', es: 'Lavanda' }, seed: 'oklch(54% 0.19 292)' },
	{ value: 'raspberry', label: { en: 'Raspberry', es: 'Frambuesa' }, seed: 'oklch(47% 0.185 345)' },
	{ value: 'orange', label: { en: 'Orange', es: 'Naranja' }, seed: 'oklch(70% 0.185 48)' }
] as const satisfies readonly { value: string; label: Text; seed: string }[];

let current = $state<string>(BRANDS[0].value);

function apply(value: string | null | undefined): void {
	current = BRANDS.find((option) => option.value === value)?.value ?? BRANDS[0].value;
	document.documentElement.dataset.brand = current;
}

/** Marca con la que se ve todo el sitio; `app.html` la aplica antes del primer pintado. */
export const brand = {
	get current() {
		return current;
	},
	set(value: string | number): void {
		apply(String(value));
		try {
			localStorage.setItem(KEY, current);
		} catch {
			// Sin almacenamiento la marca dura lo que dura la página.
		}
	},
	/** Lee la guardada y sigue a las demás ventanas: así cambian también los marcos de vista previa. */
	start(): () => void {
		apply(document.documentElement.dataset.brand);
		return on(window, 'storage', (event) => {
			if (event.key === KEY) apply(event.newValue);
		});
	}
};
