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
	play: ['color', 'size', 'clearable', 'required', 'disabled', 'error'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Times of day', es: 'Horas del día' },
			text: {
				en: 'Type the time or pick it on the clock; under a finger it opens the picker of the device. Enter 09:07 to bind an exact hour and minute.',
				es: 'Escribe la hora o elígela en el reloj; con el dedo se abre el selector del dispositivo. Escribe 09:07 para enlazar la hora y los minutos exactos.'
			},
			demo: 'Basic'
		},
		{
			id: 'limits',
			title: { en: 'Interval and limits', es: 'Intervalo y límites' },
			text: {
				en: 'With min set to 08:00 and step set to 900 seconds, the clock offers 08:00, 08:15 and so on, and a typed 08:07 is outside the step.',
				es: 'Con min en 08:00 y step en 900 segundos, el reloj ofrece 08:00, 08:15 y así sucesivamente, y un 08:07 escrito queda fuera del intervalo.'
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
