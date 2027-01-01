import type { PersonProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Person } from '@renui/svelte';`,
	use: {
		en: ['A person in a table or list', 'An avatar with a name and a line of detail'],
		es: ['Una persona en una tabla o lista', 'Un avatar con un nombre y una línea de detalle']
	},
	avoid: {
		en: ['The avatar alone: use Avatar'],
		es: ['Solo el avatar: usa Avatar']
	},
	play: ['color', 'size'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Name and details', es: 'Nombre y detalles' },
			text: {
				en: 'It joins Avatar, a name and a description. Use size="sm" inside a table, trailing for a status or action, and href to link the whole identity to the profile.',
				es: 'Une Avatar, un nombre y una descripción. Usa size="sm" dentro de una tabla, trailing para un estado o acción, y href para enlazar toda la identidad al perfil.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{
			name: 'name',
			type: 'string',
			default: "''",
			text: {
				en: 'Person name, also used for the initials.',
				es: 'Nombre de la persona, también usado para las iniciales.'
			}
		},
		{
			name: 'description',
			type: 'string',
			text: {
				en: 'Second line: email, role or identifier.',
				es: 'Segunda línea: correo, rol o identificador.'
			}
		},
		{
			name: 'src',
			type: 'string',
			text: { en: 'Photo URL.', es: 'URL de la foto.' }
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Size of the avatar and text.', es: 'Tamaño del avatar y del texto.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Avatar color.', es: 'Color del avatar.' }
		},
		{
			name: 'href',
			type: 'string',
			text: { en: 'Links the whole identity.', es: 'Enlaza toda la identidad.' }
		},
		{
			name: 'trailing',
			type: 'Snippet',
			text: {
				en: 'Content at the end, independently clickable.',
				es: 'Contenido al final, pulsable por separado.'
			}
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } }
	]
} satisfies Doc<PersonProps>;
