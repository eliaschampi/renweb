import type { TimePickerProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { TimePicker } from '@renui/svelte';`,
	use: {
		en: ['A time slot, such as an appointment or a class'],
		es: ['Un horario, como una cita o una clase']
	},
	avoid: {
		en: ['An exact minute: use Input with type time'],
		es: ['Un minuto exacto: usa Input con type time']
	},
	sections: [
		{
			id: 'basic',
			title: { en: 'Times of day', es: 'Horas del día' },
			text: {
				en: 'A Select of times every 30 minutes, shown in the locale, with a 12 or 24-hour clock. The value is an HH:MM string in 24-hour time, the same as a native time input. The list opens centered on the chosen time.',
				es: 'Un Select de horas cada 30 minutos, mostradas según el idioma, con reloj de 12 o 24 horas. El valor es un texto HH:MM en formato de 24 horas, igual que un input de hora nativo. La lista se abre centrada en la hora elegida.'
			},
			demo: 'Basic'
		},
		{
			id: 'limits',
			title: { en: 'Interval and limits', es: 'Intervalo y límites' },
			text: {
				en: 'interval sets the minutes between options, counted from midnight; min and max trim the list. A bound value between steps stays in the list, selected.',
				es: 'interval fija los minutos entre opciones, contados desde la medianoche; min y max recortan la lista. Un valor enlazado entre pasos sigue en la lista, seleccionado.'
			},
			demo: 'Limits'
		}
	],
	props: [
		{
			name: 'value',
			type: 'string',
			default: "''",
			text: {
				en: 'Selected time as HH:MM, bindable.',
				es: 'Hora seleccionada como HH:MM, enlazable con bind.'
			}
		},
		{
			name: 'interval',
			type: 'number',
			default: '30',
			text: { en: 'Minutes between options.', es: 'Minutos entre opciones.' }
		},
		{
			name: 'min',
			type: 'string',
			text: { en: 'Earliest option, HH:MM.', es: 'Primera opción, HH:MM.' }
		},
		{
			name: 'max',
			type: 'string',
			text: { en: 'Latest option, HH:MM.', es: 'Última opción, HH:MM.' }
		},
		{
			name: 'hour12',
			type: 'boolean',
			default: 'locale',
			text: { en: 'Use a 12-hour clock.', es: 'Usa un reloj de 12 horas.' }
		},
		{
			name: 'placeholder',
			type: 'string',
			text: { en: 'Text while empty.', es: 'Texto mientras está vacío.' }
		},
		{
			name: 'onchange',
			type: '(value: string) => void',
			text: { en: 'A time was chosen.', es: 'Se eligió una hora.' }
		}
	],
	propsNote: {
		en: 'Also accepts the Select field props: label, name, required, error, hint, clearable, searchable, size, width and disabled.',
		es: 'También acepta las props de campo de Select: label, name, required, error, hint, clearable, searchable, size, width y disabled.'
	}
} satisfies Doc<TimePickerProps>;
