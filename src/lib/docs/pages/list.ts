import type { ListHeaderProps, ListItemProps, ListProps } from '@renui/svelte';
import type { Doc, DocProp } from '../types';
const HEADER_PROPS: DocProp<ListHeaderProps>[] = [
	{ name: 'title', type: 'string', text: { en: 'Name of the group.', es: 'Nombre del grupo.' } },
	{ name: 'icon', type: 'IconSource', text: { en: 'Leading icon.', es: 'Icono inicial.' } },
	{
		name: 'actions',
		type: 'Snippet',
		text: { en: 'Controls at the end of the row.', es: 'Controles al final de la fila.' }
	}
];
const ITEM_PROPS: DocProp<ListItemProps>[] = [
	{ name: 'title', type: 'ListText', text: { en: 'Main line.', es: 'Línea principal.' } },
	{ name: 'description', type: 'ListText', text: { en: 'Second line.', es: 'Segunda línea.' } },
	{ name: 'icon', type: 'IconSource', text: { en: 'Leading icon.', es: 'Icono inicial.' } },
	{
		name: 'leading',
		type: 'Snippet',
		text: { en: 'Custom start, such as an avatar.', es: 'Inicio propio, como un avatar.' }
	},
	{
		name: 'trailing',
		type: 'Snippet',
		text: { en: 'Content at the end.', es: 'Contenido al final.' }
	},
	{ name: 'href', type: 'string', text: { en: 'Renders a link.', es: 'Renderiza un enlace.' } },
	{
		name: 'onclick',
		type: '(event: MouseEvent) => void',
		text: { en: 'Renders a button.', es: 'Renderiza un botón.' }
	},
	{
		name: 'selected',
		type: 'boolean',
		default: 'false',
		text: { en: 'Marks the current row.', es: 'Marca la fila actual.' }
	},
	{
		name: 'disabled',
		type: 'boolean',
		default: 'false',
		text: { en: 'Disables the row.', es: 'Deshabilita la fila.' }
	}
];

export default {
	importLine: `import { List, ListHeader, ListItem } from '@renui/svelte';`,
	use: {
		en: ['Short rows with one or two values', 'Menus of options in a panel'],
		es: ['Filas cortas con uno o dos valores', 'Menús de opciones en un panel']
	},
	avoid: {
		en: ['Several columns to compare: use Table', 'Grids of items: use Card'],
		es: ['Varias columnas para comparar: usa Table', 'Cuadrículas de elementos: usa Card']
	},
	play: ['color', 'size', 'maxHeight', 'disabled'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Title and description', es: 'Título y descripción' },
			text: {
				en: 'ListItem handles the layout and the truncation of long text. The arrow keys, Home and End walk the rows that are links or buttons.',
				es: 'ListItem resuelve la disposición y el recorte de textos largos. Las flechas, Inicio y Fin recorren las filas que son enlaces o botones.'
			},
			demo: 'Basic'
		},
		{
			id: 'header',
			title: { en: 'Sections and actions', es: 'Secciones y acciones' },
			text: {
				en: 'Start a list with a ListHeader to name a group and give it actions. A List can hold several groups.',
				es: 'Empieza una lista con un ListHeader para nombrar un grupo y darle acciones. Una List puede contener varios grupos.'
			},
			demo: 'Header'
		},
		{
			id: 'trailing',
			title: { en: 'Something at the end', es: 'Algo al final' },
			text: {
				en: 'The trailing snippet fits a status or an action. There is also leading, for an avatar.',
				es: 'El snippet trailing admite un estado o una acción. También existe leading, para un avatar.'
			},
			demo: 'Trailing'
		},
		{
			id: 'selectable',
			title: { en: 'Selectable rows', es: 'Filas seleccionables' },
			text: {
				en: 'With onclick or href, a row becomes a real button or link. Selected marks the current one.',
				es: 'Con onclick o href, una fila se vuelve un botón o enlace real. Selected marca la actual.'
			},
			demo: 'Selectable'
		}
	],
	props: [
		{
			name: 'size',
			type: "'sm' | 'md'",
			default: "'md'",
			text: { en: 'Size of the rows.', es: 'Tamaño de las filas.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Accent of selected rows.', es: 'Acento de las filas seleccionadas.' }
		},
		{
			name: 'maxHeight',
			type: "'sm' | 'md' | 'lg'",
			text: { en: 'Caps the height and scrolls.', es: 'Limita la altura y desplaza.' }
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			text: { en: 'Disables all rows.', es: 'Deshabilita todas las filas.' }
		}
	],
	propsNote: {
		en: 'List also accepts children for its items and class; ListHeader and ListItem also accept class.',
		es: 'List también acepta children para sus elementos y class; ListHeader y ListItem también aceptan class.'
	},
	moreProps: [
		{ title: 'ListItem', props: ITEM_PROPS },
		{ title: 'ListHeader', props: HEADER_PROPS }
	]
} satisfies Doc<ListProps>;
