import type { HeadingProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Heading } from '@renui/svelte';`,
	bare: true,
	use: {
		en: ['The top of every screen', 'A section title with its main actions'],
		es: [
			'La parte superior de cada pantalla',
			'El título de una sección con sus acciones principales'
		]
	},
	avoid: {
		en: [
			'Headings inside a page: set level to 2 or 3',
			'The title of a card: use the title prop of Card'
		],
		es: [
			'Títulos dentro de una página: usa level 2 o 3',
			'El título de una tarjeta: usa la prop title de Card'
		]
	},
	play: ['size', 'color'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Name the screen', es: 'Nombra la pantalla' },
			text: {
				en: 'Use one level 1 per page. It renders a real h1, which helps screen readers and search engines, and description says what the page is for.',
				es: 'Usa un level 1 por página. Renderiza un h1 real, lo que ayuda a los lectores de pantalla y a los buscadores, y description dice para qué sirve la página.'
			},
			demo: 'Basic'
		},
		{
			id: 'actions',
			title: { en: 'Add the main actions', es: 'Añade las acciones principales' },
			text: {
				en: 'The actions snippet aligns buttons to the end and wraps them on a phone. Keep one filled action here at most.',
				es: 'El snippet actions alinea los botones al final y los reordena en un móvil. Deja aquí como máximo una acción filled.'
			},
			demo: 'Actions'
		},
		{
			id: 'levels',
			title: { en: 'Levels and default size', es: 'Niveles y tamaño por defecto' },
			text: {
				en: 'level sets the place in the outline and the default size: 1 is xl, 2 is lg, 3 is md and the rest are sm. Choose the level for structure and override size only when the design asks for it.',
				es: 'level fija el lugar en el esquema y el tamaño por defecto: 1 es xl, 2 es lg, 3 es md y el resto sm. Elige el nivel por la estructura y sobrescribe size solo cuando el diseño lo pida.'
			},
			demo: 'Levels'
		},
		{
			id: 'sizes',
			title: { en: 'Sizes', es: 'Tamaños' },
			text: {
				en: 'size accepts sm, md, lg or xl. It changes the visual size without changing the heading level.',
				es: 'size acepta sm, md, lg o xl. Cambia el tamaño visual sin cambiar el nivel del encabezado.'
			},
			demo: 'Sizes'
		}
	],
	props: [
		{
			name: 'title',
			type: 'string',
			text: { en: 'Page or section title.', es: 'Título de página o sección.' }
		},
		{
			name: 'level',
			type: '1 | 2 | 3 | 4 | 5 | 6',
			text: { en: 'Place in the outline.', es: 'Lugar en el esquema.' }
		},
		{
			name: 'description',
			type: 'string',
			text: { en: 'Line under the title.', es: 'Línea bajo el título.' }
		},
		{ name: 'icon', type: 'IconSource', text: { en: 'Leading icon.', es: 'Icono inicial.' } },
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Tone of the icon.', es: 'Tono del icono.' }
		},
		{
			name: 'actions',
			type: 'Snippet',
			text: {
				en: 'Page actions, aligned to the end.',
				es: 'Acciones de la página, alineadas al final.'
			}
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'xl'",
			default: 'follows level',
			text: { en: 'Visual size of the title.', es: 'Tamaño visual del título.' }
		},
		{
			name: 'id',
			type: 'string',
			text: {
				en: 'Id of the heading, for aria-labelledby.',
				es: 'Id del encabezado, para aria-labelledby.'
			}
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<HeadingProps>;
