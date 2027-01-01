import type { PageSidebarProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { PageSidebar } from '@renui/svelte';`,
	bare: true,
	use: {
		en: [
			'Filters beside a list',
			'They stay beside the content on desktop and open as a drawer on a phone'
		],
		es: [
			'Filtros junto a una lista',
			'Quedan junto al contenido en escritorio y se abren como panel en un móvil'
		]
	},
	avoid: {
		en: ['The main navigation: use AppShell'],
		es: ['La navegación principal: usa AppShell']
	},
	sections: [
		{
			id: 'filters',
			title: { en: 'Filters beside content', es: 'Filtros junto al contenido' },
			text: {
				en: 'PageSidebar holds both columns: the sidebar snippet and the page beside it. At 64rem and below the side becomes a drawer, and the component draws the button that opens it; bind:open to close the drawer once a choice is applied.',
				es: 'PageSidebar contiene las dos columnas: el snippet sidebar y la página junto a él. A 64rem o menos, el lateral se convierte en un panel y el componente dibuja el botón que lo abre; enlaza open con bind para cerrarlo cuando se aplique una elección.'
			},
			demo: 'Filters',
			frame: true
		},
		{
			id: 'heading',
			title: { en: 'Opening it from the heading', es: 'Abrirlo desde el encabezado' },
			text: {
				en: 'To keep the filters button among the actions of the heading, give the side an id and point a Button at it with popovertarget. With an id, PageSidebar does not draw its own button, and ren-page-sidebar__open hides yours on wide screens.',
				es: 'Para mantener el botón de filtros entre las acciones del encabezado, dale un id al lateral y apunta un Button a él con popovertarget. Con id, PageSidebar no dibuja su propio botón, y ren-page-sidebar__open oculta el tuyo en pantallas anchas.'
			},
			snippet: {
				label: 'Customers.svelte',
				code: `<Heading level={1} title="Customers">
	{#snippet actions()}
		<Button
			variant="border"
			popovertarget="filters"
			class="ren-page-sidebar__open"
		>
			Filters
		</Button>
	{/snippet}
</Heading>

<PageSidebar id="filters" title="Filters">
	{#snippet sidebar()}
		<Fieldset legend="Status">…</Fieldset>
	{/snippet}
	<Table data={rows}>…</Table>
</PageSidebar>`
			}
		}
	],
	props: [
		{
			name: 'id',
			type: 'string',
			text: {
				en: 'Names the side for a Button of yours on small screens.',
				es: 'Nombra el lateral para un Button propio en pantallas pequeñas.'
			}
		},
		{
			name: 'title',
			type: 'string',
			default: "'Filters'",
			text: {
				en: 'Name of the side and of the button that opens it.',
				es: 'Nombre del lateral y del botón que lo abre.'
			}
		},
		{
			name: 'icon',
			type: 'IconSource',
			text: { en: 'Icon of the open button.', es: 'Icono del botón para abrirlo.' }
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Drawer state on small screens, bindable.',
				es: 'Estado del panel en pantallas pequeñas, enlazable con bind.'
			}
		},
		{
			name: 'sidebar',
			type: 'Snippet',
			text: {
				en: 'The side: filters, a tree, a list.',
				es: 'El lateral: filtros, un árbol, una lista.'
			}
		},
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'The page beside it.', es: 'La página junto a él.' }
		}
	]
} satisfies Doc<PageSidebarProps>;
