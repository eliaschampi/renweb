import type { IconProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Icon } from '@renui/svelte';`,
	use: {
		en: [
			'Showing a Lucide icon outside a component',
			'Sizing and coloring an icon with RenUI tokens'
		],
		es: [
			'Mostrar un icono de Lucide fuera de un componente',
			'Ajustar tamaño y color de un icono con tokens de RenUI'
		]
	},
	avoid: {
		en: [
			'Buttons and fields: pass icon to the component itself',
			'An icon on a round light: use IconTile'
		],
		es: [
			'Botones y campos: pasa icon al propio componente',
			'Un icono sobre una luz redonda: usa IconTile'
		]
	},
	play: ['color', 'size'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Sizes and colors', es: 'Tamaños y colores' },
			text: {
				en: 'Import each icon from its own path, so a page ships only what it shows. Icons are decorative by default; add aria-label when one carries meaning alone.',
				es: 'Importa cada icono desde su propia ruta, así una página incluye solo lo que muestra. Los iconos son decorativos por defecto; añade aria-label cuando uno aporte significado por sí solo.'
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
			name: 'size',
			type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | string",
			text: {
				en: 'Scale value or CSS length. Fits the control that holds it, 18px on its own.',
				es: 'Valor de la escala o longitud CSS. Se ajusta al control que lo contiene, 18px por sí solo.'
			}
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'muted' | 'inherit' | `var(--ren-${string})`",
			default: "'inherit'",
			text: { en: 'Semantic color.', es: 'Color semántico.' }
		},
		{
			name: 'stroke',
			type: 'number',
			default: '1.5',
			text: {
				en: 'Line width in pixels, the same at every size.',
				es: 'Grosor de línea en píxeles, igual en todos los tamaños.'
			}
		},
		{
			name: 'aria-label',
			type: 'string',
			text: {
				en: 'Accessible name for a meaningful icon.',
				es: 'Nombre accesible de un icono con significado.'
			}
		}
	],
	propsNote: {
		en: 'Also accepts class.',
		es: 'También acepta class.'
	}
} satisfies Doc<IconProps>;
