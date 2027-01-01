import type { DashboardChartProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { DashboardChart, DashboardBarChart, DashboardDonutChart } from '@renui/svelte';`,
	use: {
		en: ['Trends over time', 'Comparing a few categories', 'Parts of a whole'],
		es: ['Tendencias en el tiempo', 'Comparar pocas categorías', 'Partes de un todo']
	},
	avoid: {
		en: ['Exact values people must read: use Table', 'One single number: use StatCard'],
		es: ['Valores exactos que hay que leer: usa Table', 'Un solo número: usa StatCard']
	},
	play: ['color', 'valueFormat'],
	sections: [
		{
			id: 'line',
			title: { en: 'Lines', es: 'Líneas' },
			text: {
				en: 'DashboardChart compares one or more series over time. Always give it an aria-label that says what it shows.',
				es: 'DashboardChart compara una o más series en el tiempo. Dale siempre un aria-label que diga qué muestra.'
			},
			demo: 'Line'
		},
		{
			id: 'bars',
			title: { en: 'Bars', es: 'Barras' },
			text: {
				en: 'DashboardBarChart compares categories.',
				es: 'DashboardBarChart compara categorías.'
			},
			demo: 'Bars'
		},
		{
			id: 'donut',
			title: { en: 'Donut', es: 'Dona' },
			text: {
				en: 'DashboardDonutChart shows parts of a whole, and the center can hold the total.',
				es: 'DashboardDonutChart muestra partes de un todo, y el centro puede mostrar el total.'
			},
			demo: 'Donut'
		}
	],
	props: [
		{
			name: 'series',
			type: 'DashboardChartSeries[]',
			text: { en: 'Series to draw.', es: 'Series que se dibujan.' }
		},
		{
			name: 'data',
			type: 'ChartSeriesPoint[]',
			default: '[]',
			text: { en: 'One series, as points.', es: 'Una sola serie, como puntos.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Color of a single series.', es: 'Color de una sola serie.' }
		},
		{
			name: 'height',
			type: 'number',
			default: '220',
			text: {
				en: 'Least height in pixels; it grows with the card or column that holds it.',
				es: 'Altura mínima en píxeles; crece con la tarjeta o columna que lo contiene.'
			}
		},
		{
			name: 'xLabelMaxLength',
			type: 'number',
			text: {
				en: 'Hard cap for x-axis labels, ellipsis included.',
				es: 'Límite máximo para las etiquetas del eje x, con puntos suspensivos.'
			}
		},
		{
			name: 'aria-label',
			type: 'string',
			text: {
				en: 'Names the chart for screen readers.',
				es: 'Nombra el gráfico para lectores de pantalla.'
			}
		},
		{
			name: 'valueFormat',
			type: "'number' | 'currency' | 'score' | 'ratio'",
			default: "'number'",
			text: { en: 'How values are written.', es: 'Cómo se escriben los valores.' }
		},
		{
			name: 'emptyMessage',
			type: 'string',
			text: { en: 'Text with no data.', es: 'Texto sin datos.' }
		}
	]
} satisfies Doc<DashboardChartProps>;
