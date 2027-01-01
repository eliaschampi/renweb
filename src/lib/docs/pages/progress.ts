import type { ProgressProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Progress } from '@renui/svelte';`,
	use: {
		en: ['Work with a known percentage', 'Uploads, imports and long tasks'],
		es: ['Trabajo con porcentaje conocido', 'Subidas, importaciones y tareas largas']
	},
	avoid: {
		en: ['Brief waits: use Loading'],
		es: ['Esperas breves: usa Loading']
	},
	play: ['color', 'size', 'showLabel', 'animated', 'indeterminate'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Value, style and unknown time', es: 'Valor, estilo y tiempo desconocido' },
			text: {
				en: 'Pass value from 0 to 100. Use indeterminate when the total is unknown, animated for bands of light on work in progress, and give it a name with label or aria-label.',
				es: 'Pasa value de 0 a 100. Usa indeterminate cuando no se conozca el total, animated para bandas de luz en trabajo en curso, y nómbralo con label o aria-label.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{
			name: 'value',
			type: 'number',
			default: '0',
			text: { en: 'Current value.', es: 'Valor actual.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Semantic color.', es: 'Color semántico.' }
		},
		{
			name: 'size',
			type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Size.', es: 'Tamaño.' }
		},
		{
			name: 'label',
			type: 'string',
			text: { en: 'Visible name and accessible label.', es: 'Nombre visible y etiqueta accesible.' }
		},
		{
			name: 'showLabel',
			type: 'boolean',
			default: 'false',
			text: { en: 'Shows the label text.', es: 'Muestra el texto de la etiqueta.' }
		},
		{
			name: 'animated',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Bands of light run along the bar while work goes on.',
				es: 'Bandas de luz recorren la barra mientras hay trabajo en curso.'
			}
		},
		{
			name: 'indeterminate',
			type: 'boolean',
			default: 'false',
			text: { en: 'Unknown progress.', es: 'Progreso desconocido.' }
		},
		{
			name: 'oncomplete',
			type: '() => void',
			text: { en: 'Runs when it finishes.', es: 'Se ejecuta al terminar.' }
		},
		{
			name: 'labelSnippet',
			type: 'Snippet<[{ value: number; max: number }]>',
			text: { en: 'Custom label content.', es: 'Contenido propio de la etiqueta.' }
		},
		{
			name: 'aria-label',
			type: 'string',
			text: { en: 'Accessible name for the bar.', es: 'Nombre accesible de la barra.' }
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<ProgressProps>;
