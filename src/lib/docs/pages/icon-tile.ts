import type { IconTileProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { IconTile } from '@renui/svelte';`,
	use: {
		en: [
			'An icon that introduces a section or a metric',
			'Small visual anchors in lists and cards'
		],
		es: [
			'Un icono que introduce una sección o una métrica',
			'Anclas visuales pequeñas en listas y tarjetas'
		]
	},
	avoid: {
		en: ['Actions: use Button with an icon', 'People: use Avatar'],
		es: ['Acciones: usa Button con icono', 'Personas: usa Avatar']
	},
	play: ['color', 'size'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Colors and sizes', es: 'Colores y tamaños' },
			text: {
				en: 'It places an icon on a round light in any of the six roles and four sizes, from sm to xl.',
				es: 'Coloca un icono sobre una luz redonda en cualquiera de los seis roles y cuatro tamaños, de sm a xl.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{
			name: 'icon',
			type: 'IconSource',
			text: {
				en: 'Icon component or registered name.',
				es: 'Componente de icono o nombre registrado.'
			}
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Semantic color.', es: 'Color semántico.' }
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Size.', es: 'Tamaño.' }
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<IconTileProps>;
