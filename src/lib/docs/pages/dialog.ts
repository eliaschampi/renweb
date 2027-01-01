import type { DialogProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Dialog } from '@renui/svelte';`,
	use: {
		en: [
			'Confirming a decision',
			'Short forms that should not leave the page',
			'Details that need full attention'
		],
		es: [
			'Confirmar una decisión',
			'Formularios cortos que no deben salir de la página',
			'Detalles que requieren toda la atención'
		]
	},
	avoid: {
		en: [
			'A list of actions: use Dropdown',
			'A confirmation after the fact: use Toaster',
			'Long workflows: use a full page'
		],
		es: [
			'Una lista de acciones: usa Dropdown',
			'Una confirmación posterior: usa Toaster',
			'Procesos largos: usa una página completa'
		]
	},
	play: ['size', 'persistent', 'busy', 'fullScreen'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Open and close', es: 'Abrir y cerrar' },
			text: {
				en: 'Keep the dialog mounted and control it with bind:open, because RenUI animates a change of open. The title also names the dialog for screen readers. Focus moves inside and returns to the button when it closes.',
				es: 'Mantén el diálogo montado y contrólalo con bind:open, porque RenUI anima el cambio de open. El título también nombra el diálogo para los lectores de pantalla. El foco entra y vuelve al botón al cerrar.'
			},
			demo: 'Basic'
		},
		{
			id: 'form',
			title: { en: 'Recipe: a form that saves', es: 'Receta: un formulario que guarda' },
			text: {
				en: 'The footer sits outside the form, so its button calls requestSubmit, which still runs validation, and Enter keeps working in the fields. While saving, busy blocks every way out: the close button disappears and Escape and the backdrop no longer close it, so the work cannot be interrupted. Close the dialog on success.',
				es: 'El pie queda fuera del formulario, así que su botón llama a requestSubmit, que conserva la validación, y Enter sigue funcionando en los campos. Mientras guarda, busy bloquea todas las salidas: el botón de cerrar desaparece y Escape y el fondo ya no lo cierran, así el trabajo no se interrumpe. Cierra el diálogo al terminar.'
			},
			demo: 'FormDialog'
		},
		{
			id: 'long',
			title: { en: 'Long content', es: 'Contenido largo' },
			text: {
				en: 'The body scrolls on its own, keeping the title and footer in view while the content moves.',
				es: 'El cuerpo se desplaza por su cuenta y mantiene visibles el título y el pie mientras se mueve el contenido.'
			},
			demo: 'Scrollable'
		}
	],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			text: { en: 'Visible state, bindable.', es: 'Estado visible, enlazable con bind.' }
		},
		{
			name: 'title',
			type: 'string',
			text: { en: 'Heading and accessible name.', es: 'Título y nombre accesible.' }
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Width.', es: 'Ancho.' }
		},
		{
			name: 'persistent',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Holds a draft: Escape and a press outside do not close it.',
				es: 'Conserva un borrador: Escape y pulsar fuera no lo cierran.'
			}
		},
		{
			name: 'busy',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Work is under way: nothing closes it until that is done.',
				es: 'Hay trabajo en curso: nada lo cierra hasta que termine.'
			}
		},
		{
			name: 'fullScreen',
			type: 'boolean',
			default: 'false',
			text: { en: 'Fills the screen.', es: 'Ocupa toda la pantalla.' }
		},
		{ name: 'footer', type: 'Snippet', text: { en: 'Actions row.', es: 'Fila de acciones.' } },
		{
			name: 'header',
			type: 'Snippet',
			text: { en: 'Custom header, replacing title.', es: 'Cabecera propia, en lugar de title.' }
		},
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'Dialog body.', es: 'Cuerpo del diálogo.' }
		},
		{
			name: 'onclose',
			type: '() => void',
			text: { en: 'The person dismissed it.', es: 'La persona lo descartó.' }
		},
		{
			name: 'onopen',
			type: '() => void',
			text: { en: 'Opening started.', es: 'Comenzó la apertura.' }
		},
		{
			name: 'onafteropen',
			type: '() => void',
			text: { en: 'Enter animation finished.', es: 'Terminó la animación de entrada.' }
		},
		{
			name: 'onafterclose',
			type: '() => void',
			text: { en: 'The exit animation finished.', es: 'Terminó la animación de salida.' }
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<DialogProps>;
