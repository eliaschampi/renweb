import { docsUrl, libraryUrl, sveltePeer } from '$lib/site';
import type { Doc } from '../types';

export default {
	bare: true,
	sections: [
		{
			id: 'install',
			title: { en: 'Install the packages', es: 'Instala los paquetes' },
			text: {
				en: `You need Svelte ${sveltePeer}, with or without SvelteKit. Lucide is optional: it brings the icons of these pages.`,
				es: `Necesitas Svelte ${sveltePeer}, con o sin SvelteKit. Lucide es opcional: trae los iconos de estas páginas.`
			},
			snippet: { label: 'Terminal', code: 'bun add @renui/svelte @lucide/svelte' }
		},
		{
			id: 'styles',
			title: { en: 'Load the styles once', es: 'Carga los estilos una sola vez' },
			text: {
				en: 'In SvelteKit, do it in the root layout. The built-in copy is in English; setRenLocale changes it to Spanish, with its dates and currency. All the CSS of RenUI sits in cascade layers, so yours always wins.',
				es: 'En SvelteKit, hazlo en el layout raíz. Los textos integrados están en inglés; setRenLocale los cambia a español, con sus fechas y su moneda. Todo el CSS de RenUI está en capas de cascada, así que el tuyo siempre gana.'
			},
			demo: 'RootLayout',
			preview: false
		},
		{
			id: 'first-screen',
			title: { en: 'Build your first screen', es: 'Crea tu primera pantalla' },
			text: {
				en: 'Write a name and send it. The preview and the code are the same file, here and on every page.',
				es: 'Escribe un nombre y envíalo. La vista previa y el código son el mismo fichero, aquí y en todas las páginas.'
			},
			demo: 'QuickStart'
		},
		{
			id: 'icons',
			title: { en: 'Icons that fit each page', es: 'Iconos a la medida de cada página' },
			text: {
				en: 'Pass Lucide components to the icon props. With deep imports, a page ships only the icons it shows.',
				es: 'Pasa componentes de Lucide a las props icon. Con importaciones profundas, una página incluye solo los iconos que muestra.'
			},
			demo: 'Icons',
			preview: false
		},
		{
			id: 'icon-names',
			title: { en: 'Icons stored as names', es: 'Iconos guardados como nombres' },
			text: {
				en: 'A name such as icon="search" draws nothing until you register it. Do it in the layout that needs it; the full map costs about 9.7 KB gzip, so keep it out of public pages.',
				es: 'Un nombre como icon="search" no dibuja nada hasta que lo registras. Hazlo en el layout que lo necesita; el mapa completo cuesta unos 9,7 KB gzip, así que no lo lleves a páginas públicas.'
			},
			demo: 'IconRegistry',
			preview: false
		},
		{
			id: 'color-scheme',
			title: { en: 'Light, dark or system', es: 'Claro, oscuro o sistema' },
			text: {
				en: 'Optional. ColorSchemeScript applies the preference before the first paint; the controller keeps it in this browser and follows the system. Put each of them once, at the root.',
				es: 'Opcional. ColorSchemeScript aplica la preferencia antes del primer pintado; el controlador la guarda en este navegador y sigue al sistema. Pon cada uno una sola vez, en la raíz.'
			},
			demo: 'ColorScheme',
			preview: false,
			links: [
				{
					label: { en: 'Use your own brand color', es: 'Usa el color de tu marca' },
					href: '/foundations/theming'
				}
			]
		},
		{
			id: 'more',
			title: { en: 'Where to go next', es: 'Por dónde seguir' },
			text: {
				en: 'From 4.x your components stay as they are, but your own CSS now always wins over theirs, also a rule on a bare element such as a or button. Look for those first. Without SvelteKit, @renui/svelte/bun draws the same components on a page with no script.',
				es: 'Desde la 4.x tus componentes quedan como están, pero tu CSS ahora siempre gana al suyo, también una regla sobre un elemento suelto como a o button. Busca esas primero. Sin SvelteKit, @renui/svelte/bun dibuja los mismos componentes en una página sin script.'
			},
			links: [
				{
					label: { en: 'Full screens to copy', es: 'Pantallas completas para copiar' },
					href: '/examples'
				},
				{
					label: { en: 'Upgrade guide', es: 'Guía de migración' },
					href: `${docsUrl}/UPGRADE.md`
				},
				{ label: { en: 'Pages on Bun', es: 'Páginas con Bun' }, href: `${docsUrl}/BUN.md` },
				{
					label: { en: 'Report a problem', es: 'Reportar un problema' },
					href: `${libraryUrl}/issues`
				}
			]
		}
	]
} satisfies Doc;
