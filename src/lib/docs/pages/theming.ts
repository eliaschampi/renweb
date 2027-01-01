import light from '$lib/light.css?raw';
import { docsUrl } from '$lib/site';
import type { Doc } from '../types';

export default {
	bare: true,
	sections: [
		{
			id: 'brand',
			title: { en: 'One seed, every surface', es: 'Una semilla, todas las superficies' },
			text: {
				en: 'RenUI computes accents, solid fills, soft grounds, the ink on top of them and the light behind the glass from your brand color. Choose one and compare.',
				es: 'RenUI calcula acentos, rellenos, fondos suaves, la tinta que va encima y la luz tras el vidrio a partir del color de tu marca. Elige uno y compara.'
			},
			demo: 'Brand'
		},
		{
			id: 'declare',
			title: { en: 'Declare your own', es: 'Declara la tuya' },
			text: {
				en: 'Load this file after the styles of RenUI and leave out what you do not want to change. Set only the seeds, never a --ren-color-* token: those are the result.',
				es: 'Carga este fichero después de los estilos de RenUI y omite lo que no quieras cambiar. Define solo las semillas, nunca un token --ren-color-*: esos son el resultado.'
			},
			snippet: {
				label: 'app.css',
				code: `:root {
	--ren-brand-primary: oklch(47% 0.185 345);
	--ren-brand-secondary: oklch(38% 0.03 345);

	--ren-status-success: oklch(55% 0.12 160);
	--ren-status-warning: oklch(82% 0.165 82);
	--ren-status-danger: oklch(59% 0.21 34);
	--ren-status-info: oklch(53% 0.13 244);
}`
			},
			links: [
				{
					label: { en: 'Contrast rules for a brand', es: 'Reglas de contraste para una marca' },
					href: `${docsUrl}/GUIDE.md#3-theming-and-color-scheme`
				}
			]
		},
		{
			id: 'nested',
			title: { en: 'Two themes on one page', es: 'Dos temas en una página' },
			text: {
				en: 'data-theme works on any element, and what is inside takes that theme. Use it for a dark panel in a light app, or to preview both.',
				es: 'data-theme funciona en cualquier elemento, y lo que hay dentro toma ese tema. Úsalo para un panel oscuro en una aplicación clara, o para comparar ambos.'
			},
			demo: 'Nested'
		},
		{
			id: 'light',
			title: { en: 'Calm the light', es: 'Calma la luz' },
			text: {
				en: 'The light behind the glass is one token, and takes any background. By default it mixes three hues; this is the one of this site, which stays close to the brand. For a plain page, set it to none.',
				es: 'La luz tras el vidrio es un solo token y admite cualquier fondo. De serie mezcla tres tonos; esta es la de este sitio, que se queda cerca de la marca. Para una página lisa, dale el valor none.'
			},
			snippet: { label: 'app.css', code: light }
		}
	]
} satisfies Doc;
