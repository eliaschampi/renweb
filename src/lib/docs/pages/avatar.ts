import type { AvatarProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Avatar, AvatarGroup } from '@renui/svelte';`,
	use: {
		en: ['Showing who a record belongs to', 'Account menus and message lists'],
		es: ['Mostrar a quién pertenece un registro', 'Menús de cuenta y listas de mensajes']
	},
	avoid: {
		en: ['Pictures of things: use Image', 'An icon on a round light: use IconTile'],
		es: ['Imágenes de cosas: usa Image', 'Un icono sobre una luz redonda: usa IconTile']
	},
	sections: [
		{
			id: 'basic',
			title: { en: 'Initials from a name', es: 'Iniciales desde un nombre' },
			text: {
				en: 'Pass name and RenUI builds the initials, which also work as the fallback when a photo in src fails to load.',
				es: 'Pasa name y RenUI construye las iniciales, que también sirven de respaldo cuando falla la foto de src.'
			},
			demo: 'Basic'
		},
		{
			id: 'sizes',
			title: { en: 'Sizes', es: 'Tamaños' },
			text: {
				en: 'Sizes follow the shared scale, so an avatar lines up with buttons and text.',
				es: 'Los tamaños siguen la escala compartida, así un avatar se alinea con botones y texto.'
			},
			demo: 'Sizes'
		},
		{
			id: 'group',
			title: { en: 'Groups', es: 'Grupos' },
			text: {
				en: 'AvatarGroup overlaps several people and counts the rest once it passes max.',
				es: 'AvatarGroup superpone varias personas y cuenta el resto al pasar de max.'
			},
			demo: 'Group'
		}
	],
	props: [
		{
			name: 'name',
			type: 'string',
			text: {
				en: 'Name used for initials and alt text.',
				es: 'Nombre para las iniciales y el texto alternativo.'
			}
		},
		{ name: 'src', type: 'string', text: { en: 'Photo URL.', es: 'URL de la foto.' } },
		{
			name: 'alt',
			type: 'string',
			text: { en: 'Alt text of the photo.', es: 'Texto alternativo de la foto.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Background color.', es: 'Color de fondo.' }
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			text: { en: 'Size.', es: 'Tamaño.' }
		}
	],
	propsNote: {
		en: 'Also accepts class and children for fallback content instead of initials.',
		es: 'También acepta class y children para contenido de respaldo en lugar de iniciales.'
	}
} satisfies Doc<AvatarProps>;
