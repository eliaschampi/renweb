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
	play: ['color', 'size'],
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
		},
		{
			id: 'photo',
			title: { en: 'Photo, initials or icon', es: 'Foto, iniciales o icono' },
			text: {
				en: 'With src it shows the photo, and the initials of name take its place if the photo fails. Put an icon inside for something that is not a person.',
				es: 'Con src muestra la foto, y las iniciales de name ocupan su lugar si la foto falla. Pon un icono dentro para algo que no es una persona.'
			},
			demo: 'Photo'
		},
		{
			id: 'picker',
			title: { en: 'Choose a picture', es: 'Elegir una imagen' },
			text: {
				en: 'AvatarPicker is a group of radio buttons: the arrow keys change the picture, and with name it travels in a form.',
				es: 'AvatarPicker es un grupo de botones de radio: las flechas cambian la imagen y, con name, viaja en un formulario.'
			},
			demo: 'Picker'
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
	},
	moreProps: [
		{
			title: 'AvatarGroup',
			props: [
				{
					name: 'items',
					type: '{ name?, src? }[]',
					text: { en: 'The people, in order.', es: 'Las personas, en orden.' }
				},
				{
					name: 'max',
					type: 'number',
					text: {
						en: 'How many are drawn before the count.',
						es: 'Cuántas se dibujan antes de la cuenta.'
					}
				},
				{
					name: 'total',
					type: 'number',
					text: {
						en: 'How many there are, when items is only a part.',
						es: 'Cuántas hay, cuando items es solo una parte.'
					}
				}
			]
		},
		{
			title: 'AvatarPicker',
			props: [
				{
					name: 'options',
					type: '{ value, label, src }[]',
					text: {
						en: 'The pictures, each with its name.',
						es: 'Las imágenes, cada una con su nombre.'
					}
				},
				{
					name: 'value',
					type: 'string',
					text: { en: 'The chosen one, bindable.', es: 'La elegida, enlazable con bind.' }
				},
				{
					name: 'name',
					type: 'string',
					text: { en: 'Form field name.', es: 'Nombre del campo en un formulario.' }
				}
			]
		}
	]
} satisfies Doc<AvatarProps>;
