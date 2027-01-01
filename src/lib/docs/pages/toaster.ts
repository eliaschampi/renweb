import type { ToasterProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Toaster, createToaster } from '@renui/svelte';`,
	use: {
		en: [
			'Confirming an action that just finished',
			'Reporting a failure without blocking the page'
		],
		es: ['Confirmar una acción recién terminada', 'Informar de un fallo sin bloquear la página']
	},
	avoid: {
		en: ['Situations that stay true: use Alert', 'Decisions people must take: use Dialog'],
		es: ['Situaciones que siguen vigentes: usa Alert', 'Decisiones que hay que tomar: usa Dialog']
	},
	play: ['placement'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Show a message', es: 'Muestra un mensaje' },
			text: {
				en: 'Create one toaster, render one Toaster at the root of your app, and call show from anywhere. Messages pause on hover and leave by themselves.',
				es: 'Crea un toaster, renderiza un Toaster en la raíz de tu aplicación y llama a show desde cualquier parte. Los mensajes se pausan al señalarlos y se van solos.'
			},
			demo: 'Basic'
		},
		{
			id: 'inline',
			title: { en: 'A notice that stays in the page', es: 'Un aviso que se queda en la página' },
			text: {
				en: 'Notification is the piece a Toaster draws. Use it alone when the notice belongs to a place and not to a moment.',
				es: 'Notification es la pieza que dibuja un Toaster. Úsala sola cuando el aviso pertenece a un lugar y no a un momento.'
			},
			demo: 'Inline'
		}
	],
	props: [
		{
			name: 'toaster',
			type: 'ToasterController',
			text: { en: 'The queue from createToaster.', es: 'La cola de createToaster.' }
		},
		{
			name: 'placement',
			type: "'top-end' | 'top-center' | 'bottom-end' | 'bottom-center'",
			default: "'top-end'",
			text: { en: 'Where messages appear.', es: 'Dónde aparecen los mensajes.' }
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	],
	moreProps: [
		{
			title: 'Notification',
			props: [
				{
					name: 'title, message',
					type: 'string',
					text: { en: 'What happened, and what to do.', es: 'Qué pasó y qué hacer.' }
				},
				{
					name: 'color',
					type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
					text: { en: 'Its meaning.', es: 'Su significado.' }
				},
				{
					name: 'active',
					type: 'boolean',
					text: { en: 'Whether it is shown, bindable.', es: 'Si se muestra, enlazable con bind.' }
				},
				{
					name: 'duration',
					type: 'number',
					text: {
						en: 'Milliseconds before it closes by itself.',
						es: 'Milisegundos antes de cerrarse sola.'
					}
				},
				{
					name: 'closable',
					type: 'boolean',
					text: { en: 'Draws a button to close it.', es: 'Dibuja un botón para cerrarla.' }
				}
			]
		}
	]
} satisfies Doc<ToasterProps>;
