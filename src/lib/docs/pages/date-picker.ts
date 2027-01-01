import type { DatePickerProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { DatePicker } from '@renui/svelte';`,
	use: {
		en: ['Choosing a date in a form', 'A start and end date in one field, such as a stay'],
		es: [
			'Elegir una fecha en un formulario',
			'Una fecha de inicio y fin en un solo campo, como una estadía'
		]
	},
	avoid: {
		en: [
			'A calendar that stays in view: use Calendar',
			'Typing a date quickly, such as a birth date: use Input with type date'
		],
		es: [
			'Un calendario siempre a la vista: usa Calendar',
			'Escribir una fecha rápido, como una fecha de nacimiento: usa Input con type date'
		]
	},
	play: ['type', 'color', 'size', 'range', 'clearable', 'required', 'disabled', 'error'],
	sections: [
		{
			id: 'basic',
			title: { en: 'One date', es: 'Una fecha' },
			text: {
				en: 'The field opens a calendar and shows the chosen day in the locale. The value is a YYYY-MM-DD string, the same as a native date input, so it renders the same day on the server and in every time zone.',
				es: 'El campo abre un calendario y muestra el día elegido según el idioma. El valor es un texto YYYY-MM-DD, igual que un input de fecha nativo, así se ve el mismo día en el servidor y en cualquier zona horaria.'
			},
			demo: 'Basic'
		},
		{
			id: 'range',
			title: { en: 'A date range', es: 'Un rango de fechas' },
			text: {
				en: 'With range, bind start and end. Both are written together once the second day is picked. With name, the form submits the ISO interval start/end.',
				es: 'Con range, enlaza start y end. Ambas se escriben juntas al elegir el segundo día. Con name, el formulario envía el intervalo ISO inicio/fin.'
			},
			demo: 'Range'
		},
		{
			id: 'month',
			title: { en: 'A month', es: 'Un mes' },
			text: {
				en: 'With type month, the calendar shows the months of a year and the value is a YYYY-MM string, the same as a native month input. It also works with range, min and max.',
				es: 'Con type month, el calendario muestra los meses de un año y el valor es un texto YYYY-MM, igual que un input de mes nativo. También funciona con range, min y max.'
			},
			demo: 'Month'
		},
		{
			id: 'limits',
			title: { en: 'Limits and blocked days', es: 'Límites y días bloqueados' },
			text: {
				en: 'min and max bound the calendar and its month and year menus. isDateDisabled blocks single days, such as weekends or holidays. Validate the date on the server as well.',
				es: 'min y max acotan el calendario y sus menús de mes y año. isDateDisabled bloquea días sueltos, como fines de semana o feriados. Valida la fecha también en el servidor.'
			},
			demo: 'Limits'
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
			name: 'format',
			type: 'Intl.DateTimeFormatOptions',
			default: "{ dateStyle: 'medium' }",
			text: {
				en: 'How the field shows the date, in the locale. With type month it defaults to a long month and the year.',
				es: 'Cómo muestra la fecha el campo, según el idioma. Con type month usa por defecto el mes largo y el año.'
			}
		},
		{ name: 'label', type: 'string', text: { en: 'Visible label.', es: 'Etiqueta visible.' } },
		{
			name: 'placeholder',
			type: 'string',
			text: { en: 'Text while empty.', es: 'Texto mientras está vacío.' }
		},
		{
			name: 'name',
			type: 'string',
			text: {
				en: 'Submits the date, or start/end with range.',
				es: 'Envía la fecha, o inicio/fin con range.'
			}
		},
		{
			name: 'required',
			type: 'boolean',
			default: 'false',
			text: { en: 'Takes part in native validation.', es: 'Participa en la validación nativa.' }
		},
		{
			name: 'error',
			type: 'boolean | string',
			default: 'false',
			text: {
				en: 'Invalid state; a string is shown as the message.',
				es: 'Estado inválido; un texto se muestra como mensaje.'
			}
		},
		{
			name: 'hint',
			type: 'string',
			text: { en: 'Helper text below the field.', es: 'Texto de ayuda bajo el campo.' }
		},
		{
			name: 'clearable',
			type: 'boolean',
			default: 'true, unless required',
			text: {
				en: 'Shows a clear button while a date is set.',
				es: 'Muestra un botón para borrar mientras hay una fecha.'
			}
		},
		{
			name: 'size',
			type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Field size.', es: 'Tamaño del campo.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Accent of the selection.', es: 'Acento de la selección.' }
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			text: { en: 'Disables it.', es: 'Lo deshabilita.' }
		},
		{
			name: 'onchange',
			type: '(value: string, end?: string) => void',
			text: {
				en: 'A date was chosen; with range, once both ends are set.',
				es: 'Se eligió una fecha; con range, cuando ambos extremos están definidos.'
			}
		}
	],
	propsNote: {
		en: 'Also accepts id, aria-label and class.',
		es: 'También acepta id, aria-label y class.'
	}
} satisfies Doc<DatePickerProps>;
