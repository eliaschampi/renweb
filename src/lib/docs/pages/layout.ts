import type { Doc } from '../types';

export default {
	bare: true,
	use: {
		en: [
			'ren-stack: one thing under another, the most used class in real apps',
			'ren-flex: things in a row, with space between them',
			'ren-grid: columns that adapt to the screen'
		],
		es: [
			'ren-stack: una cosa bajo otra, la clase más usada en aplicaciones reales',
			'ren-flex: cosas en fila, con espacio entre ellas',
			'ren-grid: columnas que se adaptan a la pantalla'
		]
	},
	avoid: {
		en: [
			'Margins between components: let the parent set the gap',
			'Fixed pixel widths: they break on phones',
			'Inline styles: every spacing has a class or a token'
		],
		es: [
			'Márgenes entre componentes: deja que el padre defina el espacio',
			'Anchos fijos en píxeles: se rompen en móviles',
			'Estilos en línea: cada espacio tiene su clase o token'
		]
	},
	sections: [
		{
			id: 'frame',
			title: { en: 'Choose the frame first', es: 'Elige primero el marco' },
			text: {
				en: 'AppShell for an app with pages, Workspace for a tool that edits, PageSidebar for filters beside a list. A public page or a sign-in needs none: a centered column is enough. Inside any of them, these classes set the distances.',
				es: 'AppShell para una aplicación con páginas, Workspace para una herramienta de edición, PageSidebar para filtros junto a una lista. Una página pública o un acceso no necesitan ninguno: basta una columna centrada. Dentro de todos ellos, estas clases marcan las distancias.'
			},
			links: [
				{ label: { en: 'AppShell', es: 'AppShell' }, href: '/components/app-shell' },
				{ label: { en: 'Workspace', es: 'Workspace' }, href: '/components/workspace' },
				{ label: { en: 'PageSidebar', es: 'PageSidebar' }, href: '/components/page-sidebar' },
				{ label: { en: 'Sign-in screen', es: 'Pantalla de acceso' }, href: '/examples/sign-in' }
			]
		},
		{
			id: 'stack',
			title: { en: 'Stack: one under another', es: 'Stack: una cosa bajo otra' },
			text: {
				en: 'Use ren-stack with a size from 2xs to xl. Sizes also set the rhythm of a page: sm or md inside a block, lg or xl between sections. A stack stretches its children, so fields fill the width. Keep a button at its own width with a ren-flex row, as in this form.',
				es: 'Usa ren-stack con un tamaño de 2xs a xl. Los tamaños también marcan el ritmo de una página: sm o md dentro de un bloque, lg o xl entre secciones. Un stack estira a sus hijos, así los campos ocupan todo el ancho. Deja un botón con su propio ancho usando una fila ren-flex, como en este formulario.'
			},
			demo: 'Stack'
		},
		{
			id: 'flex',
			title: { en: 'Flex: the toolbar pattern', es: 'Flex: el patrón de barra de herramientas' },
			text: {
				en: 'Title on one side and actions on the other is the most repeated row in any app. Combine ren-flex with ren-justify--between, center the items, and add ren-flex--wrap so it never overflows on a phone.',
				es: 'Título a un lado y acciones al otro es la fila más repetida de cualquier aplicación. Combina ren-flex con ren-justify--between, centra los elementos y añade ren-flex--wrap para que nunca se desborde en un móvil.'
			},
			demo: 'Toolbar'
		},
		{
			id: 'grid',
			title: {
				en: 'Grid: cards that fit the screen',
				es: 'Grid: tarjetas que se ajustan a la pantalla'
			},
			text: {
				en: 'ren-grid--cards fits as many cards as the width allows, with no breakpoints to manage. Resize the window to see it.',
				es: 'ren-grid--cards coloca tantas tarjetas como permita el ancho, sin puntos de corte que gestionar. Cambia el tamaño de la ventana para verlo.'
			},
			demo: 'Cards'
		},
		{
			id: 'columns',
			title: { en: 'Fixed columns on large screens', es: 'Columnas fijas en pantallas grandes' },
			text: {
				en: 'Use ren-grid--columns-2-lg, 3-lg or 4-lg for fields that sit side by side on desktop and stack on a phone.',
				es: 'Usa ren-grid--columns-2-lg, 3-lg o 4-lg para campos que van en paralelo en escritorio y se apilan en un móvil.'
			},
			demo: 'Columns'
		},
		{
			id: 'truncate',
			title: { en: 'Long text that must not overflow', es: 'Texto largo que no debe desbordarse' },
			text: {
				en: 'In a flex row, text refuses to shrink until you add ren-min-width--0. Pair it with ren-text-ellipsis to cut long names.',
				es: 'En una fila flex, el texto no se encoge hasta que añades ren-min-width--0. Combínalo con ren-text-ellipsis para recortar nombres largos.'
			},
			demo: 'Truncate'
		}
	]
} satisfies Doc;
