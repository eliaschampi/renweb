import type { ImageProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Image } from '@renui/svelte';`,
	use: {
		en: ['Photos with loading and error states', 'Keeping a layout stable before an image arrives'],
		es: [
			'Fotos con estados de carga y error',
			'Mantener estable el diseño antes de que llegue una imagen'
		]
	},
	avoid: {
		en: ['People: use Avatar', 'The image of a card: use the image prop of Card'],
		es: ['Personas: usa Avatar', 'La imagen de una tarjeta: usa la prop image de Card']
	},
	play: ['fit', 'radius', 'zoom'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Ratio and fit', es: 'Proporción y ajuste' },
			text: {
				en: 'Ratio reserves the space, so the page does not jump while the image loads. Always write a useful alt.',
				es: 'Ratio reserva el espacio, así la página no salta mientras carga la imagen. Escribe siempre un alt útil.'
			},
			demo: 'Basic'
		},
		{
			id: 'error',
			title: { en: 'When the photo does not arrive', es: 'Cuando la foto no llega' },
			text: {
				en: 'The space stays and says what is missing. Write errorLabel for the people who read it.',
				es: 'El espacio se mantiene y dice qué falta. Escribe errorLabel para quien lo lee.'
			},
			demo: 'Error'
		}
	],
	props: [
		{ name: 'src', type: 'string', text: { en: 'Image URL.', es: 'URL de la imagen.' } },
		{
			name: 'alt',
			type: 'string',
			default: "''",
			text: { en: 'Alternative text.', es: 'Texto alternativo.' }
		},
		{ name: 'ratio', type: 'string', text: { en: 'Aspect ratio.', es: 'Proporción.' } },
		{
			name: 'fit',
			type: "'cover' | 'contain'",
			default: "'cover'",
			text: { en: 'How it fills the box.', es: 'Cómo llena el espacio.' }
		},
		{
			name: 'radius',
			type: "'none' | 'sm' | 'md' | 'lg' | 'full'",
			default: "'lg'",
			text: { en: 'Corner radius.', es: 'Radio de las esquinas.' }
		},
		{
			name: 'loading',
			type: "'eager' | 'lazy'",
			default: "'lazy'",
			text: { en: 'Native loading mode.', es: 'Modo de carga nativo.' }
		},
		{
			name: 'zoom',
			type: 'boolean',
			default: 'false',
			text: { en: 'Zooms on hover.', es: 'Amplía al señalar.' }
		},
		{
			name: 'srcset',
			type: 'string',
			text: { en: 'Native responsive sources.', es: 'Fuentes adaptables nativas.' }
		},
		{
			name: 'sizes',
			type: 'string',
			text: { en: 'Sizes for srcset.', es: 'Tamaños para srcset.' }
		},
		{
			name: 'width',
			type: 'number',
			text: {
				en: 'Intrinsic width in px; with height keeps the ratio with no layout shift.',
				es: 'Ancho intrínseco en px; con height conserva la proporción sin saltos.'
			}
		},
		{
			name: 'height',
			type: 'number',
			text: { en: 'Intrinsic height in px.', es: 'Alto intrínseco en px.' }
		},
		{
			name: 'fetchpriority',
			type: "'high' | 'low' | 'auto'",
			text: { en: 'Native fetch priority.', es: 'Prioridad de descarga nativa.' }
		},
		{
			name: 'errorLabel',
			type: 'string',
			text: {
				en: 'Message when the image fails to load.',
				es: 'Mensaje cuando la imagen no carga.'
			}
		}
	],
	propsNote: {
		en: 'Also accepts class, onload and onerror.',
		es: 'También acepta class, onload y onerror.'
	}
} satisfies Doc<ImageProps>;
