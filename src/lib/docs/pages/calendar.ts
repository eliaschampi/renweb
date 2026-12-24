import type { CalendarProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Calendar } from '@renui/svelte';`,
	use: {
		en: ['A calendar that stays in view, such as a booking panel'],
		es: ['Un calendario siempre a la vista, como un panel de reservas']
	},
	avoid: {
		en: ['A date inside a form field: use DatePicker'],
		es: ['Una fecha dentro de un campo de formulario: usa DatePicker']
	},
	sections: [
		{
			id: 'basic',
			title: { en: 'One date', es: 'Una fecha' },
			text: {
				en: 'Arrows move between days, PageUp and PageDown change the month (with Shift, the year), and Home and End go to the edges of the week. The month and year menus are native selects, so phones use their own picker.',
				es: 'Las flechas se mueven entre días, PageUp y PageDown cambian el mes (con Shift, el año), y Home y End van a los extremos de la semana. Los menús de mes y año son selects nativos, así los móviles usan su propio selector.'
			},
			demo: 'Basic'
		},
		{
			id: 'range',
			title: { en: 'A range', es: 'Un rango' },
			text: {
				en: 'With range, the first click sets one end and the band follows the pointer or the keyboard until the second click. Give the grid an aria-label when no heading names it.',
				es: 'Con range, el primer clic fija un extremo y la banda sigue al puntero o al teclado hasta el segundo clic. Dale un aria-label a la cuadrícula cuando ningún título la nombre.'
			},
			demo: 'Range'
		}
	],
	props: [
		{
			name: 'type',
			type: "'date' | 'month'",
			default: "'date'",
			text: {
				en: 'Pick days as YYYY-MM-DD, or months as YYYY-MM on a month grid.',
				es: 'Elige días como YYYY-MM-DD, o meses como YYYY-MM en una cuadrícula de meses.'
			}
		},
		{
			name: 'value',
			type: 'string',
			default: "''",
			text: {
				en: 'Selected date as YYYY-MM-DD, bindable.',
				es: 'Fecha seleccionada como YYYY-MM-DD, enlazable con bind.'
			}
		},
		{
			name: 'range',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Pick a start and end instead of one date.',
				es: 'Elige un inicio y un fin en lugar de una fecha.'
			}
		},
		{
			name: 'start',
			type: 'string',
			default: "''",
			text: { en: 'Range start, bindable.', es: 'Inicio del rango, enlazable con bind.' }
		},
		{
			name: 'end',
			type: 'string',
			default: "''",
			text: { en: 'Range end, bindable.', es: 'Fin del rango, enlazable con bind.' }
		},
		{
			name: 'min',
			type: 'string',
			text: { en: 'Earliest selectable date.', es: 'Primera fecha seleccionable.' }
		},
		{
			name: 'max',
			type: 'string',
			text: { en: 'Latest selectable date.', es: 'Última fecha seleccionable.' }
		},
		{
			name: 'isDateDisabled',
			type: '(date: string) => boolean',
			text: {
				en: 'Blocks single days, such as weekends.',
				es: 'Bloquea días sueltos, como fines de semana.'
			}
		},
		{
			name: 'weekStart',
			type: '0 | 1 | 2 | 3 | 4 | 5 | 6',
			default: 'locale',
			text: {
				en: 'First day of the week, 0 for Sunday.',
				es: 'Primer día de la semana, 0 para domingo.'
			}
		},
		{
			name: 'color',
			type: 'RenColor',
			default: "'primary'",
			text: { en: 'Accent of the selection and today.', es: 'Acento de la selección y de hoy.' }
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			text: { en: 'Disables it.', es: 'Lo deshabilita.' }
		},
		{
			name: 'aria-label',
			type: 'string',
			default: 'the month/year shown',
			text: {
				en: 'Accessible name of the day or month grid.',
				es: 'Nombre accesible de la cuadrícula de días o meses.'
			}
		},
		{
			name: 'onchange',
			type: '(value: string, end?: string) => void',
			text: {
				en: 'A date was chosen; with range, once both ends are set.',
				es: 'Se eligió una fecha; con range, cuando ambos extremos están definidos.'
			}
		}
	]
} satisfies Doc<CalendarProps>;
