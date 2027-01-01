import type { CardProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Card } from '@renui/svelte';`,
	bare: true,
	use: {
		en: [
			'Grouping related information',
			'Items in a grid: products, plans, reports',
			'Whole surfaces that open something, with href or onclick'
		],
		es: [
			'Agrupar información relacionada',
			'Elementos en una cuadrícula: productos, planes, informes',
			'Superficies completas que abren algo, con href u onclick'
		]
	},
	avoid: {
		en: [
			'Rows of records: use Table or List',
			'Spacing alone: use ren-stack',
			'A focused task over the page: use Dialog'
		],
		es: [
			'Filas de registros: usa Table o List',
			'Solo separar contenido: usa ren-stack',
			'Una tarea concreta sobre la página: usa Dialog'
		]
	},
	play: ['color', 'lit', 'selected'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Title and content', es: 'Título y contenido' },
			text: {
				en: 'Title, description, icon and actions fill the header. Content is spaced from the header and footer by default; set spaced={false} when the content layers its own gaps.',
				es: 'Title, description, icon y actions llenan la cabecera. El contenido queda separado de la cabecera y el pie por defecto; usa spaced={false} cuando el contenido gestione sus propios espacios.'
			},
			demo: 'Basic'
		},
		{
			id: 'footer',
			title: { en: 'Footer actions', es: 'Acciones en el pie' },
			text: {
				en: 'The footer snippet keeps actions in a predictable place at the bottom of the card.',
				es: 'El snippet footer mantiene las acciones en un lugar predecible al final de la tarjeta.'
			},
			demo: 'Footer'
		},
		{
			id: 'section',
			title: { en: 'Title, icon and actions', es: 'Título, icono y acciones' },
			text: {
				en: 'The header aligns the title, icon and actions in one row across sections and dashboards, and the footer keeps the actions at the bottom. One Card with a header and footer replaces the old DashboardSection.',
				es: 'La cabecera alinea título, icono y acciones en una fila en secciones y dashboards, y el pie mantiene las acciones al final. Una Card con cabecera y pie sustituye al antiguo DashboardSection.'
			},
			demo: 'Section'
		},
		{
			id: 'lit',
			title: { en: 'What the page is about', es: 'De qué trata la página' },
			text: {
				en: 'Add lit to light the card from its corner with its color. eyebrow names the list, person or period in view; one lit card for each page is enough.',
				es: 'Añade lit para iluminar la tarjeta desde su esquina con su color. eyebrow nombra la lista, persona o periodo a la vista; basta con una tarjeta lit por página.'
			},
			demo: 'Lit'
		},
		{
			id: 'link',
			title: {
				en: 'The whole card as a link or button',
				es: 'Toda la tarjeta como enlace o botón'
			},
			text: {
				en: 'Use href for a real link and onclick for a button action. The whole card is the target and controls inside it still work on their own. For links that open another tab, target and rel are forwarded.',
				es: 'Usa href para un enlace real y onclick para una acción de botón. Toda la tarjeta es el objetivo y los controles de dentro siguen funcionando por separado. En enlaces que abren otra pestaña, target y rel se reenvían.'
			},
			demo: 'Link'
		},
		{
			id: 'selected',
			title: { en: 'Selectable cards', es: 'Tarjetas seleccionables' },
			text: {
				en: 'Selected marks the current choice, which works well for picking a plan. On a button card it sets aria-pressed; press a card to try it.',
				es: 'Selected marca la opción actual, ideal para elegir un plan. En una tarjeta con onclick fija aria-pressed; pulsa una tarjeta para probarlo.'
			},
			demo: 'Selected'
		},
		{
			id: 'media',
			title: { en: 'With a picture', es: 'Con una imagen' },
			text: {
				en: 'image takes an address and reserves its height; media takes whatever you draw.',
				es: 'image recibe una dirección y reserva su alto; media recibe lo que tú dibujes.'
			},
			demo: 'Media'
		}
	],
	props: [
		{ name: 'title', type: 'string', text: { en: 'Heading.', es: 'Título.' } },
		{
			name: 'eyebrow',
			type: 'string',
			text: { en: 'Short line over the title.', es: 'Línea breve sobre el título.' }
		},
		{
			name: 'description',
			type: 'string',
			text: { en: 'Line under the heading.', es: 'Línea bajo el título.' }
		},
		{
			name: 'icon',
			type: 'IconSource',
			text: { en: 'Mark of the title.', es: 'Icono del título.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Tone of the icon and light.', es: 'Tono del icono y de la luz.' }
		},
		{
			name: 'lit',
			type: 'boolean',
			default: 'false',
			text: { en: 'Lights the card from its corner.', es: 'Ilumina la tarjeta desde su esquina.' }
		},
		{
			name: 'level',
			type: '1 | 2 | 3 | 4 | 5 | 6',
			default: '3',
			text: { en: 'Heading level of the title.', es: 'Nivel del encabezado del título.' }
		},
		{
			name: 'actions',
			type: 'Snippet',
			text: { en: 'Controls beside the title.', es: 'Controles junto al título.' }
		},
		{
			name: 'href',
			type: 'string',
			text: { en: 'Renders the card as a link.', es: 'Renderiza la tarjeta como enlace.' }
		},
		{
			name: 'target',
			type: 'string',
			text: { en: 'Link browsing context.', es: 'Contexto de navegación del enlace.' }
		},
		{
			name: 'rel',
			type: 'string',
			text: { en: 'Link relationship metadata.', es: 'Metadatos de relación del enlace.' }
		},
		{
			name: 'onclick',
			type: '(event: MouseEvent) => void',
			text: { en: 'Makes the card a button.', es: 'Convierte la tarjeta en botón.' }
		},
		{
			name: 'selected',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Marks the current choice of its set.',
				es: 'Marca la opción actual de su conjunto.'
			}
		},
		{
			name: 'image',
			type: 'string',
			text: { en: 'Image URL at the top.', es: 'URL de una imagen arriba.' }
		},
		{
			name: 'imageAlt',
			type: 'string',
			text: {
				en: 'Alt text; omit it for decoration.',
				es: 'Texto alternativo; omítelo si es decorativa.'
			}
		},
		{
			name: 'imageHeight',
			type: 'number',
			text: { en: 'Image height in pixels.', es: 'Alto de la imagen en píxeles.' }
		},
		{
			name: 'media',
			type: 'Snippet',
			text: {
				en: 'Custom media, replacing image.',
				es: 'Contenido visual propio, en lugar de image.'
			}
		},
		{ name: 'header', type: 'Snippet', text: { en: 'Custom header.', es: 'Cabecera propia.' } },
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'Card content.', es: 'Contenido de la tarjeta.' }
		},
		{ name: 'footer', type: 'Snippet', text: { en: 'Footer content.', es: 'Contenido del pie.' } },
		{
			name: 'spaced',
			type: 'boolean',
			default: 'true',
			text: {
				en: 'Separates header, content and footer.',
				es: 'Separa cabecera, contenido y pie.'
			}
		},
		{
			name: 'aria-label',
			type: 'string',
			text: {
				en: 'Name of an interactive card without a title.',
				es: 'Nombre de una tarjeta interactiva sin título.'
			}
		},
		{ name: 'class', type: 'string', text: { en: 'Extra class.', es: 'Clase adicional.' } },
		{ name: 'style', type: 'string', text: { en: 'Inline styles.', es: 'Estilos en línea.' } }
	]
} satisfies Doc<CardProps>;
