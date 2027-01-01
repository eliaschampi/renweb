import type { WorkspacePanelProps, WorkspaceProps } from '@renui/svelte';
import type { Doc, DocProp } from '../types';

const PANEL_PROPS: DocProp<WorkspacePanelProps>[] = [
	{
		name: 'side',
		type: "'start' | 'end' | 'bottom'",
		text: { en: 'Where it stands; one panel for each side.', es: 'Dónde está; un panel por lado.' }
	},
	{
		name: 'title',
		type: 'string',
		text: {
			en: 'Drawn over what it holds, and its accessible name.',
			es: 'Se dibuja sobre su contenido y es su nombre accesible.'
		}
	},
	{
		name: 'open',
		type: 'boolean',
		default: 'true',
		text: {
			en: 'Whether it is on screen, bindable.',
			es: 'Si está en pantalla, enlazable con bind.'
		}
	},
	{
		name: 'size',
		type: 'number',
		default: '264 / 220',
		text: {
			en: 'Its width, or the height of a bottom one, in pixels, bindable. It is written when the edge is let go, ready to be saved.',
			es: 'Su ancho, o el alto de uno inferior, en píxeles, enlazable con bind. Se escribe al soltar el borde, listo para guardarse.'
		}
	},
	{
		name: 'min',
		type: 'number',
		default: '200 / 120',
		text: { en: 'Least size, in pixels.', es: 'Tamaño mínimo, en píxeles.' }
	},
	{
		name: 'max',
		type: 'number',
		default: '440 / 480',
		text: { en: 'Greatest size, in pixels.', es: 'Tamaño máximo, en píxeles.' }
	},
	{
		name: 'actions',
		type: 'Snippet',
		text: {
			en: 'Beside the title: a button to add, a menu.',
			es: 'Junto al título: un botón para añadir, un menú.'
		}
	},
	{
		name: 'children',
		type: 'Snippet',
		text: { en: 'What it holds; it scrolls by itself.', es: 'Su contenido, con scroll propio.' }
	}
];

export default {
	importLine: `import { Toolbar, Workspace, WorkspacePanel } from '@renui/svelte';`,
	use: {
		en: [
			'A tool that edits: a drawing, a map, a document',
			'Panels people resize, hide and bring back'
		],
		es: [
			'Una herramienta de edición: un dibujo, un mapa, un documento',
			'Paneles que se ajustan, se ocultan y vuelven'
		]
	},
	avoid: {
		en: ['The pages of an application: use AppShell', 'Filters beside a list: use PageSidebar'],
		es: [
			'Las páginas de una aplicación: usa AppShell',
			'Filtros junto a una lista: usa PageSidebar'
		]
	},
	sections: [
		{
			id: 'editor',
			title: { en: 'Panels around a canvas', es: 'Paneles alrededor de un lienzo' },
			text: {
				en: 'Workspace takes the whole window, so give it a route without AppShell. What is not a panel is the stage. A panel is resized from its edge with the pointer or the arrow keys, and a double press gives it back its usual size. On a phone the panels are sheets, one at a time.',
				es: 'Workspace ocupa toda la ventana, así que dale una ruta sin AppShell. Lo que no es un panel es el lienzo. Un panel se ajusta desde su borde con el puntero o las flechas, y una doble pulsación le devuelve su tamaño habitual. En un móvil los paneles son hojas, una cada vez.'
			},
			demo: 'Editor',
			frame: true
		},
		{
			id: 'bleed',
			title: { en: 'The stage to the edges', es: 'El lienzo hasta los bordes' },
			text: {
				en: 'With bleed the stage runs under the panels, for a map, a video or a photo. A bottom panel holds what goes along time; min and max say how far its edge can be dragged.',
				es: 'Con bleed el lienzo pasa bajo los paneles, para un mapa, un vídeo o una foto. Un panel inferior guarda lo que va a lo largo del tiempo; min y max dicen hasta dónde se arrastra su borde.'
			},
			demo: 'Bleed',
			frame: true
		}
	],
	props: [
		{
			name: 'header',
			type: 'Snippet',
			text: {
				en: 'Over everything: up to three toolbars, shared out at the start, the middle and the end.',
				es: 'Sobre todo lo demás: hasta tres barras, repartidas al inicio, en el centro y al final.'
			}
		},
		{
			name: 'tools',
			type: 'Snippet',
			text: {
				en: 'At the start edge: a vertical Toolbar.',
				es: 'En el borde inicial: una Toolbar vertical.'
			}
		},
		{
			name: 'status',
			type: 'Snippet',
			text: {
				en: 'Under everything: what is chosen, a zoom, a state.',
				es: 'Debajo de todo: lo elegido, un zoom, un estado.'
			}
		},
		{
			name: 'bleed',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Runs the stage under the panels, up to the edges of the window.',
				es: 'Extiende el lienzo bajo los paneles, hasta los bordes de la ventana.'
			}
		},
		{
			name: 'children',
			type: 'Snippet',
			text: {
				en: 'The panels and the stage, in reading order.',
				es: 'Los paneles y el lienzo, en orden de lectura.'
			}
		}
	],
	propsNote: {
		en: 'Both also accept class, and a panel accepts id.',
		es: 'Ambos aceptan también class, y un panel acepta id.'
	},
	moreProps: [{ title: 'WorkspacePanel', props: PANEL_PROPS }]
} satisfies Doc<WorkspaceProps>;
