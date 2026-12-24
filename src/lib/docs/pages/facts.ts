import type { FactProps, FactsProps } from '@renui/svelte';
import type { Doc, DocProp } from '../types';

const FACT_PROPS: DocProp<FactProps>[] = [
	{ name: 'label', type: 'string', text: { en: 'What the value is.', es: 'Qué es el valor.' } },
	{
		name: 'value',
		type: 'string | number | null',
		text: { en: 'The value as text.', es: 'El valor como texto.' }
	},
	{
		name: 'icon',
		type: 'IconSource',
		text: { en: 'Leading icon tile.', es: 'Icono inicial en su recuadro.' }
	},
	{
		name: 'color',
		type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
		default: "'primary'",
		text: { en: 'Tone of the icon tile.', es: 'Tono del recuadro del icono.' }
	},
	{
		name: 'onclick',
		type: '(event: MouseEvent) => void',
		text: { en: 'Opens a detail from the label.', es: 'Abre un detalle desde la etiqueta.' }
	},
	{
		name: 'aria-label',
		type: 'string',
		text: {
			en: 'Distinguishes actions with the same label.',
			es: 'Distingue acciones con la misma etiqueta.'
		}
	},
	{
		name: 'children',
		type: 'Snippet',
		text: { en: 'Rich value, replacing value.', es: 'Valor enriquecido, en lugar de value.' }
	},
	{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
];

export default {
	importLine: `import { Fact, Facts } from '@renui/svelte';`,
	use: {
		en: [
			'The details of a customer, order or student',
			'Read-only values in a profile',
			'Summaries inside a Card'
		],
		es: [
			'Los detalles de un cliente, pedido o alumno',
			'Valores de solo lectura en un perfil',
			'Resúmenes dentro de una Card'
		]
	},
	avoid: {
		en: [
			'Editable values: use Input',
			'Many records side by side: use Table',
			'Big dashboard numbers: use StatCard'
		],
		es: [
			'Valores editables: usa Input',
			'Muchos registros en paralelo: usa Table',
			'Números grandes de dashboard: usa StatCard'
		]
	},
	sections: [
		{
			id: 'details',
			title: { en: 'Details of a record', es: 'Detalles de un registro' },
			text: {
				en: 'Facts lays out label and value pairs as a description list, in as many columns as fit. Put Fact items inside; min sets the narrowest column.',
				es: 'Facts dispone los pares de etiqueta y valor como una lista de descripción, en tantas columnas como quepan. Pon elementos Fact dentro; min define la columna más estrecha.'
			},
			demo: 'Details'
		},
		{
			id: 'rich',
			title: { en: 'Rich values and actions', es: 'Valores enriquecidos y acciones' },
			text: {
				en: 'Pass content as children instead of value when the value is more than text, such as a status chip. A Fact with onclick turns its label into a button that opens a detail; give it an aria-label when several share the same label.',
				es: 'Pasa contenido como children en lugar de value cuando el valor es más que texto, como un chip de estado. Un Fact con onclick convierte su etiqueta en un botón que abre un detalle; dale un aria-label cuando varios compartan la misma etiqueta.'
			},
			demo: 'Rich'
		}
	],
	props: [
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'The Fact items.', es: 'Los elementos Fact.' }
		},
		{
			name: 'min',
			type: 'string',
			text: {
				en: 'Minimum column width; defaults to the md token with icons and the sm token otherwise.',
				es: 'Ancho mínimo de columna; por defecto, el token md con iconos y el token sm si no.'
			}
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	],
	moreProps: [{ title: 'Fact', props: FACT_PROPS }]
} satisfies Doc<FactsProps>;
