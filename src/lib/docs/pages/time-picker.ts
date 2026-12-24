import type { TimePickerProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { TimePicker } from '@renui/svelte';`,
	use: {
		en: ['An exact local time for an appointment'],
		es: ['Una hora local exacta para una cita']
	},
	avoid: {
		en: ['A fixed list of appointment slots. Use Select.'],
		es: ['Una lista cerrada de turnos. Usa Select.']
	},
	sections: [
		{
			id: 'basic',
			title: { en: 'Times of day', es: 'Horas del día' },
			text: {
				en: 'The native time field follows the device clock format. Enter 09:07 to bind an exact hour and minute.',
				es: 'El campo nativo sigue el formato de reloj del dispositivo. Escribe 09:07 para enlazar la hora y los minutos exactos.'
			},
			demo: 'Basic'
		},
		{
			id: 'limits',
			title: { en: 'Interval and limits', es: 'Intervalo y límites' },
			text: {
				en: 'With min set to 08:00 and step set to 900 seconds, 08:15 is valid and 08:07 is outside the step.',
				es: 'Con min en 08:00 y step en 900 segundos, 08:15 es válido y 08:07 queda fuera del intervalo.'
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
			name: 'defaultValue',
			type: 'string',
			text: {
				en: 'Initial value when the form resets.',
				es: 'Valor inicial al restablecer el formulario.'
			}
		},
		{
			name: 'step',
			type: "number | 'any'",
			default: '60',
			text: { en: 'Validation increment in seconds.', es: 'Incremento de validación en segundos.' }
		},
		{
			name: 'min',
			type: 'string',
			text: { en: 'Earliest valid time, HH:MM.', es: 'Hora mínima, HH:MM.' }
		},
		{
			name: 'max',
			type: 'string',
			text: { en: 'Latest valid time, HH:MM.', es: 'Hora máxima, HH:MM.' }
		},
		{
			name: 'onchange',
			type: '(value: string) => void',
			text: { en: 'A time was chosen.', es: 'Se eligió una hora.' }
		}
	],
	propsNote: {
		en: 'Field props include label, name, required, error, hint, clearable (on by default), readonly, size and disabled.',
		es: 'Admite label, name, required, error, hint, clearable (activo por defecto), readonly, size y disabled.'
	}
} satisfies Doc<TimePickerProps>;
