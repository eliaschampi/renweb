import type { MessageProps, MessageListProps } from '@renui/svelte';
import type { Doc, DocProp } from '../types';
const LIST_PROPS: DocProp<MessageListProps>[] = [
	{
		name: 'aria-label',
		type: 'string',
		default: 'locale',
		text: {
			en: 'Accessible name of the scroll region.',
			es: 'Nombre accesible de la región con scroll.'
		}
	},
	{
		name: 'busy',
		type: 'boolean',
		default: 'false',
		text: {
			en: 'A reply is still streaming; assistive tech waits for the finished row.',
			es: 'Una respuesta aún se está transmitiendo; la tecnología de asistencia espera la fila terminada.'
		}
	},
	{
		name: 'loading',
		type: 'boolean',
		default: 'false',
		text: {
			en: 'Shows that older messages are loading.',
			es: 'Indica que se cargan mensajes anteriores.'
		}
	},
	{
		name: 'onloadmore',
		type: '() => void',
		text: { en: 'Runs when the top is reached.', es: 'Se ejecuta al llegar arriba.' }
	}
];

export default {
	importLine: `import { Message, MessageList } from '@renui/svelte';`,
	use: {
		en: ['Chats and comment threads', 'Conversations between people'],
		es: ['Chats e hilos de comentarios', 'Conversaciones entre personas']
	},
	avoid: {
		en: ['System notices: use Alert or Toaster'],
		es: ['Avisos del sistema: usa Alert o Toaster']
	},
	play: ['align', 'variant', 'color', 'grouped'],
	sections: [
		{
			id: 'basic',
			title: { en: 'A conversation', es: 'Una conversación' },
			text: {
				en: 'MessageList scrolls and takes the height of its parent, so give the parent one. Use align end for your own messages, and name and time for context.',
				es: 'MessageList se desplaza y toma la altura de su padre, así que dale una. Usa align end en tus propios mensajes, y name y time para dar contexto.'
			},
			demo: 'Basic'
		},
		{
			id: 'variants',
			title: { en: 'Everything a conversation has', es: 'Todo lo que tiene una conversación' },
			text: {
				en: 'grouped joins a message to the one before, outline and ghost set apart an assistant or a note of the system, footer holds what can be done, and busy shows that someone writes.',
				es: 'grouped une un mensaje al anterior, outline y ghost distinguen a un asistente o una nota del sistema, footer guarda lo que se puede hacer y busy muestra que alguien escribe.'
			},
			demo: 'Variants'
		}
	],
	props: [
		{
			name: 'align',
			type: "'start' | 'end'",
			default: "'start'",
			text: { en: 'Side of the message.', es: 'Lado del mensaje.' }
		},
		{
			name: 'variant',
			type: "'soft' | 'filled' | 'outline' | 'ghost'",
			default: 'soft at start, filled at end',
			text: { en: 'Bubble style.', es: 'Estilo de la burbuja.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: 'neutral at start, primary at end',
			text: { en: 'Bubble accent.', es: 'Acento de la burbuja.' }
		},
		{ name: 'name', type: 'string', text: { en: 'Author.', es: 'Autor.' } },
		{ name: 'time', type: 'string', text: { en: 'Time label.', es: 'Etiqueta de hora.' } },
		{
			name: 'grouped',
			type: 'boolean',
			default: 'false',
			text: { en: 'Joins it to the previous message.', es: 'Lo une al mensaje anterior.' }
		},
		{
			name: 'avatar',
			type: 'Snippet',
			text: { en: 'Avatar content.', es: 'Contenido del avatar.' }
		},
		{
			name: 'footer',
			type: 'Snippet',
			text: { en: 'Content under the bubble.', es: 'Contenido bajo la burbuja.' }
		},
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'Bubble content.', es: 'Contenido de la burbuja.' }
		}
	],
	propsNote: {
		en: 'Message also accepts class; MessageList also accepts class and children.',
		es: 'Message también acepta class; MessageList también acepta class y children.'
	},
	moreProps: [{ title: 'MessageList', props: LIST_PROPS }]
} satisfies Doc<MessageProps>;
