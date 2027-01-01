import type { TooltipProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Tooltip } from '@renui/svelte';`,
	use: {
		en: ['Naming an icon button', 'A short extra detail'],
		es: ['Nombrar un botón de icono', 'Un detalle breve adicional']
	},
	avoid: {
		en: [
			'Information people must read: put it on the page',
			'Actions or links inside: use Dialog or Dropdown'
		],
		es: [
			'Información que hay que leer: ponla en la página',
			'Acciones o enlaces dentro: usa Dialog o Dropdown'
		]
	},
	play: ['color', 'placement'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Name an icon button', es: 'Nombra un botón de icono' },
			text: {
				en: 'It opens on hover and on keyboard focus. RenUI links the text to the control as its description. The aria-label is still needed, because a description is not a name.',
				es: 'Se abre al señalar y al enfocar con el teclado. RenUI enlaza el texto con el control como su descripción. El aria-label sigue siendo necesario, porque una descripción no es un nombre.'
			},
			demo: 'Basic'
		},
		{
			id: 'placement',
			title: { en: 'Placement', es: 'Posición' },
			text: {
				en: 'Top is the default, and it flips by itself when there is no room.',
				es: 'Top es el valor por defecto y cambia solo cuando falta espacio.'
			},
			demo: 'Placement'
		},
		{
			id: 'disabled',
			title: { en: 'Explain a disabled button', es: 'Explica un botón deshabilitado' },
			text: {
				en: 'Disabled controls take no pointer events, so the tooltip wrapper still opens on hover. Say why it is not available.',
				es: 'Los controles deshabilitados no reciben eventos de puntero, así que el contenedor del tooltip sigue abriéndose. Di por qué no está disponible.'
			},
			demo: 'Disabled'
		},
		{
			id: 'content',
			title: { en: 'More than one line', es: 'Más de una línea' },
			text: {
				en: 'The content snippet replaces text. It is for reading only: what has to be pressed goes in a Dropdown.',
				es: 'El snippet content reemplaza a text. Es solo para leer: lo que se pulsa va en un Dropdown.'
			},
			demo: 'Content'
		}
	],
	props: [
		{ name: 'text', type: 'string', text: { en: 'Plain text.', es: 'Texto simple.' } },
		{
			name: 'placement',
			type: "'top' | 'bottom' | 'left' | 'right'",
			default: "'top'",
			text: { en: 'Preferred side.', es: 'Lado preferido.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			text: {
				en: 'Tints the bubble; neutral without one.',
				es: 'Tiñe la burbuja; neutra si se omite.'
			}
		},
		{
			name: 'delay',
			type: 'number',
			default: '0',
			text: { en: 'Delay before showing, in ms.', es: 'Espera antes de mostrar, en ms.' }
		},
		{
			name: 'content',
			type: 'Snippet',
			text: { en: 'Rich content, replacing text.', es: 'Contenido enriquecido, en lugar de text.' }
		},
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'The element it describes.', es: 'El elemento que describe.' }
		}
	],
	propsNote: {
		en: 'Also accepts class.',
		es: 'También acepta class.'
	}
} satisfies Doc<TooltipProps>;
