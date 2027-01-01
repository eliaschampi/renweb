import type { Lang, SitePath, Text } from '$lib/i18n';

export interface NavItem {
	path: SitePath;
	label: Text;
	/** Resumen de la página: entradilla, meta descripción y catálogo. */
	description: Text;
}

export interface NavGroup {
	id: string;
	label: Text;
	items: readonly NavItem[];
}

/** Una pantalla completa de `src/lib/demos/examples/`. */
export interface Example extends NavItem {
	/** Fichero de la pantalla, sin extensión; su dirección es el mismo nombre en kebab-case. */
	demo: string;
	/** Páginas de los componentes que sostienen la pantalla. */
	uses: readonly string[];
}

const component = (slug: string, name: string, description: Text): NavItem => ({
	path: `/components/${slug}`,
	label: { en: name, es: name },
	description
});

const example = (
	slug: string,
	demo: string,
	label: Text,
	description: Text,
	uses: readonly string[]
): Example => ({ path: `/examples/${slug}`, demo, label, description, uses });

const HOME: NavItem = {
	path: '/',
	label: { en: 'Home', es: 'Inicio' },
	description: {
		en: 'RenUI: Svelte 5 components of glass and light, app frames and full screens, in English and Spanish.',
		es: 'RenUI: componentes Svelte 5 de vidrio y luz, marcos de aplicación y pantallas completas, en inglés y español.'
	}
};

const CATALOG: NavItem = {
	path: '/components',
	label: { en: 'All components', es: 'Todos los componentes' },
	description: {
		en: 'Every component of RenUI, live and grouped by what it is for.',
		es: 'Todos los componentes de RenUI, en vivo y agrupados por su propósito.'
	}
};

const GALLERY: NavItem = {
	path: '/examples',
	label: { en: 'Examples', es: 'Ejemplos' },
	description: {
		en: 'The screens of one small company, built only with RenUI. Open them, use them and copy their code.',
		es: 'Las pantallas de una pequeña empresa, hechas solo con RenUI. Ábrelas, úsalas y copia su código.'
	}
};

/** Familias de componentes: menú y catálogo. */
export const COMPONENT_GROUPS: readonly NavGroup[] = [
	{
		id: 'frames',
		label: { en: 'App frames', es: 'Marcos de aplicación' },
		items: [
			component('app-shell', 'AppShell', {
				en: 'The frame of an application: navigation, icon rail, phone drawer and top bar, drawn from data.',
				es: 'El marco de una aplicación: navegación, riel de iconos, panel móvil y barra superior, a partir de datos.'
			}),
			component('workspace', 'Workspace', {
				en: 'The frame of a tool that edits: panels to resize and hide around a canvas.',
				es: 'El marco de una herramienta de edición: paneles que se ajustan y se ocultan alrededor de un lienzo.'
			}),
			component('toolbar', 'Toolbar', {
				en: 'The tools of a document in one bar, reached with the arrow keys.',
				es: 'Las herramientas de un documento en una barra, que se recorren con las flechas.'
			}),
			component('page-sidebar', 'PageSidebar', {
				en: 'Filters beside content, and a panel on phones.',
				es: 'Filtros junto al contenido, y un panel en móviles.'
			})
		]
	},
	{
		id: 'navigation',
		label: { en: 'Navigation', es: 'Navegación' },
		items: [
			component('heading', 'Heading', {
				en: 'A page or section title with its description, icon and actions.',
				es: 'Un título de página o sección con descripción, icono y acciones.'
			}),
			component('tabs', 'Tabs', {
				en: 'Switch between sections of one page with a full keyboard model.',
				es: 'Cambia entre secciones de una página con control completo por teclado.'
			}),
			component('pagination', 'Pagination', {
				en: 'Move through pages of results, with real links when you need them.',
				es: 'Muévete entre páginas de resultados, con enlaces reales cuando los necesites.'
			})
		]
	},
	{
		id: 'actions',
		label: { en: 'Actions', es: 'Acciones' },
		items: [
			component('button', 'Button', {
				en: 'Five styles, six colors and four sizes for every action, link and toggle.',
				es: 'Cinco estilos, seis colores y cuatro tamaños para cada acción, enlace e interruptor.'
			}),
			component('toggle-group', 'ToggleGroup', {
				en: 'Several independent options that can be on at the same time.',
				es: 'Varias opciones independientes que pueden estar activas a la vez.'
			}),
			component('segmented-control', 'SegmentedControl', {
				en: 'One choice from two to five short options, always in view.',
				es: 'Una elección entre dos y cinco opciones cortas, siempre a la vista.'
			}),
			component('tag-option', 'TagOption', {
				en: 'Pick a visible option, such as a size or a variant.',
				es: 'Elige una opción visible, como una talla o una variante.'
			})
		]
	},
	{
		id: 'forms',
		label: { en: 'Forms', es: 'Formularios' },
		items: [
			component('input', 'Input', {
				en: 'Text fields with a label, icons, hints and error messages built in.',
				es: 'Campos de texto con etiqueta, iconos, ayudas y mensajes de error integrados.'
			}),
			component('textarea', 'Textarea', {
				en: 'Multi-line text with the same label, hint and error as Input.',
				es: 'Texto de varias líneas con la misma etiqueta, ayuda y error que Input.'
			}),
			component('number-input', 'NumberInput', {
				en: 'Numbers with stepper buttons, limits and keyboard control.',
				es: 'Números con botones de paso, límites y control por teclado.'
			}),
			component('select', 'Select', {
				en: 'Pick one option from a list, with search when the list is long.',
				es: 'Elige una opción de una lista, con búsqueda cuando la lista es larga.'
			}),
			component('remote-select', 'RemoteSelect', {
				en: 'A Select that searches on your server as people type.',
				es: 'Un Select que busca en tu servidor mientras se escribe.'
			}),
			component('checkbox', 'Checkbox', {
				en: 'A yes or no that is sent with the form.',
				es: 'Un sí o no que se envía con el formulario.'
			}),
			component('radio', 'Radio', {
				en: 'One choice from a visible list, with room to explain each option.',
				es: 'Una elección de una lista visible, con espacio para explicar cada opción.'
			}),
			component('switch', 'Switch', {
				en: 'A setting that takes effect the moment it changes.',
				es: 'Un ajuste que surte efecto en el momento en que cambia.'
			}),
			component('slider', 'Slider', {
				en: 'Choose a rough value inside a range.',
				es: 'Elige un valor aproximado dentro de un rango.'
			}),
			component('date-picker', 'DatePicker', {
				en: 'A date or a date range in one field, picked on a calendar.',
				es: 'Una fecha o un rango de fechas en un campo, elegidos en un calendario.'
			}),
			component('calendar', 'Calendar', {
				en: 'A month grid always in view, for one date or a range.',
				es: 'Una cuadrícula del mes siempre a la vista, para una fecha o un rango.'
			}),
			component('time-picker', 'TimePicker', {
				en: 'An exact local time, typed or picked on a clock that only offers valid times.',
				es: 'Una hora local exacta, escrita o elegida en un reloj que solo ofrece horas válidas.'
			}),
			component('file-upload', 'FileUpload', {
				en: 'Choose files with validation and a list of what was added.',
				es: 'Elige archivos con validación y una lista de lo añadido.'
			}),
			component('fieldset', 'Fieldset', {
				en: 'Groups related fields under one heading inside a form.',
				es: 'Agrupa campos relacionados bajo un título dentro de un formulario.'
			})
		]
	},
	{
		id: 'data',
		label: { en: 'Data', es: 'Datos' },
		items: [
			component('table', 'Table', {
				en: 'Rows of records with search, selection, pagination and loading states.',
				es: 'Tablas de registros con búsqueda, selección, paginación y estados de carga.'
			}),
			component('list', 'List', {
				en: 'Short rows with a title, a description and an action.',
				es: 'Filas cortas con un título, una descripción y una acción.'
			}),
			component('facts', 'Facts', {
				en: 'Label and value pairs that describe a record.',
				es: 'Pares de etiqueta y valor que describen un registro.'
			}),
			component('stat-card', 'StatCard', {
				en: 'The key numbers of a dashboard.',
				es: 'Los números clave de un dashboard.'
			}),
			component('dashboard-chart', 'Charts', {
				en: 'Line, bar and donut charts with no extra dependencies.',
				es: 'Gráficos de línea, barras y dona sin dependencias extra.'
			}),
			component('message', 'Message', {
				en: 'Chat bubbles and a scrolling conversation.',
				es: 'Burbujas de chat y una conversación con scroll.'
			}),
			component('drive', 'Drive', {
				en: 'A file manager in parts: grid, list, upload dialog, preview and sidebar.',
				es: 'Un gestor de archivos por piezas: cuadrícula, lista, subida, vista previa y barra lateral.'
			})
		]
	},
	{
		id: 'surfaces',
		label: { en: 'Surfaces and identity', es: 'Superficies e identidad' },
		items: [
			component('card', 'Card', {
				en: 'A surface that groups related content, with header, actions, media and footer.',
				es: 'Una superficie que agrupa contenido relacionado, con cabecera, acciones, medios y pie.'
			}),
			component('collapse', 'Collapse', {
				en: 'Content that opens and closes in place.',
				es: 'Contenido que se abre y se cierra en su sitio.'
			}),
			component('divider', 'Divider', {
				en: 'A line between groups of content, with an optional label.',
				es: 'Una línea entre grupos de contenido, con etiqueta opcional.'
			}),
			component('chip', 'Chip', {
				en: 'Compact labels for statuses, categories and active filters.',
				es: 'Etiquetas compactas para estados, categorías y filtros activos.'
			}),
			component('person', 'Person', {
				en: 'An avatar with a name and a line of detail.',
				es: 'Un avatar con un nombre y una línea de detalle.'
			}),
			component('avatar', 'Avatar', {
				en: 'A person as a photo or as initials, alone, in a group or as a choice.',
				es: 'Una persona como foto o como iniciales, sola, en grupo o como elección.'
			}),
			component('image', 'Image', {
				en: 'Images with a stable layout, and loading and error states.',
				es: 'Imágenes con disposición estable y estados de carga y error.'
			}),
			component('icon', 'Icon', {
				en: 'Lucide icons sized and colored with RenUI tokens.',
				es: 'Iconos de Lucide con tamaño y color de los tokens de RenUI.'
			}),
			component('icon-tile', 'IconTile', {
				en: 'An icon on a round light, in any color role and size.',
				es: 'Un icono sobre una luz redonda, en cualquier rol de color y tamaño.'
			})
		]
	},
	{
		id: 'overlays',
		label: { en: 'Overlays', es: 'Capas' },
		items: [
			component('dialog', 'Dialog', {
				en: 'A modal window for focused tasks and confirmations.',
				es: 'Una ventana modal para tareas concretas y confirmaciones.'
			}),
			component('dropdown', 'Dropdown', {
				en: 'A menu of actions anchored to a button.',
				es: 'Un menú de acciones anclado a un botón.'
			}),
			component('context', 'Context', {
				en: 'A right-click menu for the item under the pointer.',
				es: 'Un menú de clic derecho para el elemento bajo el puntero.'
			}),
			component('tooltip', 'Tooltip', {
				en: 'A short hint on hover and keyboard focus.',
				es: 'Una ayuda breve al señalar o enfocar con el teclado.'
			})
		]
	},
	{
		id: 'feedback',
		label: { en: 'Feedback', es: 'Avisos' },
		items: [
			component('alert', 'Alert', {
				en: 'A message that stays on the page until the situation changes.',
				es: 'Un mensaje que permanece en la página hasta que la situación cambia.'
			}),
			component('toaster', 'Toaster', {
				en: 'Short messages that confirm an action and leave by themselves, and the Notification they are made of.',
				es: 'Mensajes breves que confirman una acción y se van solos, y la Notification de la que están hechos.'
			}),
			component('empty-state', 'EmptyState', {
				en: 'What to show when there is nothing to show, and what to do next.',
				es: 'Qué mostrar cuando no hay nada que mostrar y qué hacer a continuación.'
			}),
			component('error-state', 'ErrorState', {
				en: 'Error pages such as 404, in the active language.',
				es: 'Páginas de error como 404, en el idioma activo.'
			}),
			component('loading', 'Loading', {
				en: 'Two panes in motion for waits with an unknown layout.',
				es: 'Dos láminas en movimiento para esperas de disposición desconocida.'
			}),
			component('skeleton', 'Skeleton', {
				en: 'Placeholders that keep the layout while content loads.',
				es: 'Marcadores que mantienen la disposición mientras carga el contenido.'
			}),
			component('progress', 'Progress', {
				en: 'A bar for work with a known percentage.',
				es: 'Una barra para trabajo con porcentaje conocido.'
			}),
			component('status-indicator', 'StatusIndicator', {
				en: 'A small point of light with an explanation.',
				es: 'Un pequeño punto de luz con explicación.'
			})
		]
	}
];

export const EXAMPLES: readonly Example[] = [
	example(
		'dashboard',
		'Dashboard',
		{ en: 'Overview', es: 'Resumen' },
		{
			en: 'Sales of a period against the one before, where they came from and what has to be roasted today.',
			es: 'Ventas de un periodo frente al anterior, de dónde vinieron y qué hay que tostar hoy.'
		},
		['app-shell', 'stat-card', 'dashboard-chart', 'segmented-control', 'table', 'progress']
	),
	example(
		'orders',
		'Orders',
		{ en: 'Orders', es: 'Pedidos' },
		{
			en: 'Filters beside a table, each one shown as a chip, actions on many rows and the detail in a dialog.',
			es: 'Filtros junto a una tabla, cada uno visible como chip, acciones sobre varias filas y el detalle en un diálogo.'
		},
		['page-sidebar', 'table', 'chip', 'dialog', 'facts', 'toaster']
	),
	example(
		'customer',
		'Customer',
		{ en: 'Customer record', es: 'Ficha de cliente' },
		{
			en: 'One person: who they are, what they bought, the notes of the team and a form to correct the data.',
			es: 'Una persona: quién es, qué compró, las notas del equipo y un formulario para corregir los datos.'
		},
		['card', 'facts', 'tabs', 'dialog', 'input', 'textarea']
	),
	example(
		'inbox',
		'Inbox',
		{ en: 'Inbox', es: 'Mensajes' },
		{
			en: 'Conversations at one side and the chat at the other. On a phone the list is a drawer.',
			es: 'Las conversaciones a un lado y el chat al otro. En un móvil la lista es un panel.'
		},
		['message', 'list', 'page-sidebar', 'avatar', 'status-indicator']
	),
	example(
		'files',
		'Files',
		{ en: 'Files', es: 'Archivos' },
		{
			en: 'Folders, a grid or a list, upload with progress and the trash, with the Drive components.',
			es: 'Carpetas, cuadrícula o lista, subida con progreso y papelera, con los componentes de Drive.'
		},
		['drive', 'toggle-group', 'context', 'empty-state']
	),
	example(
		'settings',
		'Settings',
		{ en: 'Settings', es: 'Ajustes' },
		{
			en: 'A form that says what is wrong beside each field, switches that act at once and a way to undo.',
			es: 'Un formulario que dice qué falla junto a cada campo, interruptores que actúan al momento y forma de deshacer.'
		},
		['tabs', 'fieldset', 'select', 'switch', 'time-picker', 'alert']
	),
	example(
		'editor',
		'Editor',
		{ en: 'Label editor', es: 'Editor de etiquetas' },
		{
			en: 'A tool that edits: layers, properties and a canvas to drag on, with undo, zoom and keyboard.',
			es: 'Una herramienta de edición: capas, propiedades y un lienzo donde arrastrar, con deshacer, zoom y teclado.'
		},
		['workspace', 'toolbar', 'slider', 'segmented-control', 'list']
	),
	example(
		'shop',
		'Shop',
		{ en: 'Shop', es: 'Tienda' },
		{
			en: 'A public page without an app frame: products, sizes, a cart and its total.',
			es: 'Una página pública sin marco de aplicación: productos, tamaños, un carrito y su total.'
		},
		['card', 'tag-option', 'number-input', 'dialog']
	),
	example(
		'sign-in',
		'SignIn',
		{ en: 'Sign in', es: 'Acceso' },
		{
			en: 'One task in the middle of the screen, with its errors and its wait.',
			es: 'Una sola tarea en el centro de la pantalla, con sus errores y su espera.'
		},
		['input', 'checkbox', 'button', 'divider']
	)
];

/** Única fuente del menú de documentación, en orden de lectura. */
export const DOCS_MENU: readonly NavGroup[] = [
	{
		id: 'start',
		label: { en: 'Start', es: 'Empezar' },
		items: [
			{
				path: '/getting-started',
				label: { en: 'Get started', es: 'Primeros pasos' },
				description: {
					en: 'Install RenUI, load its styles, pick a language and icons, and build your first screen.',
					es: 'Instala RenUI, carga sus estilos, elige idioma e iconos y crea tu primera pantalla.'
				}
			}
		]
	},
	{
		id: 'foundations',
		label: { en: 'Foundations', es: 'Fundamentos' },
		items: [
			{
				path: '/foundations/theming',
				label: { en: 'Theming', es: 'Tema y marca' },
				description: {
					en: 'One brand color lights every surface, in light and in dark. Try it on this page.',
					es: 'Un color de marca ilumina todas las superficies, en claro y en oscuro. Pruébalo en esta página.'
				}
			},
			{
				path: '/foundations/colors',
				label: { en: 'Colors', es: 'Colores' },
				description: {
					en: 'The six color roles, what each one means, and how to use them in components and CSS.',
					es: 'Los seis roles de color, qué significa cada uno y cómo usarlos en componentes y CSS.'
				}
			},
			{
				path: '/foundations/typography',
				label: { en: 'Typography', es: 'Tipografía' },
				description: {
					en: 'Sizes, weights and text colors, and which font your app really shows.',
					es: 'Tamaños, pesos y colores de texto, y qué fuente muestra de verdad tu aplicación.'
				}
			},
			{
				path: '/foundations/layout',
				label: { en: 'Layout', es: 'Layout' },
				description: {
					en: 'Which frame to start from, and the few classes that arrange almost every screen.',
					es: 'De qué marco partir y las pocas clases que ordenan casi todas las pantallas.'
				}
			}
		]
	},
	...COMPONENT_GROUPS
];

/** Páginas de documentación: las que tienen datos en `src/lib/docs/pages`. */
export const DOC_ITEMS: readonly NavItem[] = DOCS_MENU.flatMap((group) => group.items);

export const COMPONENTS: readonly NavItem[] = COMPONENT_GROUPS.flatMap((group) => group.items);

/** Todas las páginas del sitio: metadatos y búsqueda. */
export const NAV_ITEMS: readonly NavItem[] = [HOME, CATALOG, ...DOC_ITEMS, GALLERY, ...EXAMPLES];

/** Último tramo de una ruta: nombra los datos de la página y la carpeta de sus demos. */
export const slugOf = (path: string): string => path.slice(path.lastIndexOf('/') + 1);

export const navItemFor = (path: SitePath): NavItem | undefined =>
	NAV_ITEMS.find((item) => item.path === path);

/** Título de una página en el idioma pedido. */
export const pageTitle = (item: NavItem, lang: Lang): string =>
	item === HOME ? 'RenUI · Svelte 5' : `${item.label[lang]} · RenUI`;
