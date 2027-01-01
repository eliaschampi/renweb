import type { StatCardProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { StatCard } from '@renui/svelte';`,
	bare: true,
	use: {
		en: ['The key numbers of a dashboard'],
		es: ['Los números clave de un dashboard']
	},
	avoid: {
		en: ['Details of one record: use Facts', 'Trends over time: use a chart'],
		es: ['Detalles de un registro: usa Facts', 'Tendencias en el tiempo: usa un gráfico']
	},
	play: ['color'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Numbers at a glance', es: 'Números de un vistazo' },
			text: {
				en: 'Put them in a ren-grid--cards. description adds context under the number, and with href the whole card becomes a link to the detail.',
				es: 'Ponlas en un ren-grid--cards. description añade contexto bajo el número y, con href, toda la tarjeta se convierte en un enlace al detalle.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{ name: 'title', type: 'string', text: { en: 'What the number is.', es: 'Qué es el número.' } },
		{
			name: 'value',
			type: 'number | string',
			text: { en: 'The number or text.', es: 'El número o texto.' }
		},
		{ name: 'icon', type: 'IconSource', text: { en: 'Icon.', es: 'Icono.' } },
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Tone of the icon.', es: 'Tono del icono.' }
		},
		{
			name: 'description',
			type: 'string',
			text: { en: 'What puts the number in context.', es: 'Lo que sitúa el número en contexto.' }
		},
		{
			name: 'href',
			type: 'string',
			text: { en: 'Makes the card a link.', es: 'Convierte la tarjeta en enlace.' }
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<StatCardProps>;
