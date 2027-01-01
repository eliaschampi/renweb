import type { AppShellProps, SidebarHeaderProps } from '@renui/svelte';
import type { Doc, DocProp } from '../types';

const HEADER_PROPS: DocProp<SidebarHeaderProps>[] = [
	{
		name: 'name',
		type: 'string',
		text: { en: 'Name of the workspace or account.', es: 'Nombre del espacio o la cuenta.' }
	},
	{
		name: 'description',
		type: 'string',
		text: {
			en: 'Second line: role, email or identifier.',
			es: 'Segunda línea: rol, correo o identificador.'
		}
	},
	{
		name: 'src',
		type: 'string',
		text: { en: 'Photo or logo URL.', es: 'URL de la foto o el logo.' }
	},
	{
		name: 'cover',
		type: 'string | Snippet',
		text: { en: 'Picture behind it.', es: 'Imagen de fondo.' }
	},
	{
		name: 'trailing',
		type: 'Snippet',
		text: { en: 'Content after the name.', es: 'Contenido después del nombre.' }
	},
	{
		name: 'onclick',
		type: '(event: MouseEvent) => void',
		text: {
			en: 'Makes the whole header a switcher button.',
			es: 'Convierte toda la cabecera en un botón de cambio.'
		}
	},
	{
		name: 'popovertarget',
		type: 'string',
		text: {
			en: 'Opens a popover, such as a Dropdown.',
			es: 'Abre un popover, como un Dropdown.'
		}
	}
];

export default {
	importLine: `import { AppShell, SidebarHeader } from '@renui/svelte';`,
	use: {
		en: ['The frame of an application', 'Navigation, rail, phone drawer and top bar from data'],
		es: [
			'El marco de una aplicación',
			'Navegación, riel, panel móvil y barra superior a partir de datos'
		]
	},
	avoid: {
		en: ['Filters beside a page: use PageSidebar', 'Navigation inside a page: use Tabs'],
		es: ['Filtros junto a una página: usa PageSidebar', 'Navegación dentro de una página: usa Tabs']
	},
	sections: [
		{
			id: 'shell',
			title: { en: 'The application shell', es: 'El marco de la aplicación' },
			text: {
				en: 'AppShell draws the navigation column, its icon rail, the phone drawer, the sticky bar and main from items. The document scrolls, so scroll restoration and sticky positions behave like any page; --ren-sticky-top marks where the bar ends.',
				es: 'AppShell dibuja la columna de navegación, su riel de iconos, el panel móvil, la barra fija y main a partir de items. El documento hace scroll, así que la restauración de posición y los elementos fijos funcionan como en cualquier página; --ren-sticky-top marca dónde termina la barra.'
			},
			demo: 'Shell',
			frame: true
		},
		{
			id: 'groups',
			title: { en: 'Links, groups and badges', es: 'Enlaces, grupos y contadores' },
			text: {
				en: 'An item is a link (label, href, icon and optional current and badge) or a group (label, icon, items). Groups open in place, or beside the rail when it is folded with bind:rail, and the arrow keys walk the pages. Use onnavigate only when another client router needs its own link handler.',
				es: 'Un elemento es un enlace (label, href, icon y, opcionalmente, current y badge) o un grupo (label, icon, items). Los grupos se abren en su sitio o junto al riel cuando se pliega con bind:rail, y las flechas recorren las páginas. Usa onnavigate solo si otro router de cliente necesita su propio manejador de enlaces.'
			},
			demo: 'Groups',
			frame: true
		},
		{
			id: 'switcher',
			title: { en: 'Change of workspace or account', es: 'Cambio de espacio o de cuenta' },
			text: {
				en: 'SidebarHeader is a button when it has something to do. Give it the props of a Dropdown trigger and it opens the menu, also from the folded rail.',
				es: 'SidebarHeader es un botón cuando tiene algo que hacer. Dale las props del disparador de un Dropdown y abre el menú, también desde el riel plegado.'
			},
			demo: 'Switcher',
			frame: true
		}
	],
	props: [
		{
			name: 'items',
			type: 'NavItem[]',
			text: { en: 'Links and groups of links.', es: 'Enlaces y grupos de enlaces.' }
		},
		{
			name: 'title',
			type: 'string',
			text: {
				en: 'Page name in the bar; defaults to the current link.',
				es: 'Nombre de la página en la barra; por defecto, el enlace activo.'
			}
		},
		{
			name: 'rail',
			type: 'boolean',
			default: 'false',
			text: {
				en: 'Folds the navigation to icons on wide screens, bindable.',
				es: 'Pliega la navegación a iconos en pantallas anchas, enlazable con bind.'
			}
		},
		{
			name: 'aria-label',
			type: 'string',
			default: 'locale',
			text: { en: 'Name of the navigation landmark.', es: 'Nombre de la región de navegación.' }
		},
		{
			name: 'header',
			type: 'Snippet',
			text: {
				en: 'Above the links, usually a SidebarHeader.',
				es: 'Sobre los enlaces, normalmente un SidebarHeader.'
			}
		},
		{
			name: 'actions',
			type: 'Snippet',
			text: {
				en: 'End of the bar: search, account menu.',
				es: 'Final de la barra: búsqueda, menú de cuenta.'
			}
		},
		{
			name: 'children',
			type: 'Snippet',
			text: { en: 'The page, inside main.', es: 'La página, dentro de main.' }
		},
		{
			name: 'onnavigate',
			type: '(event: MouseEvent, link: NavLink) => void',
			text: {
				en: 'Runs when a link is pressed, for custom routers.',
				es: 'Se ejecuta al pulsar un enlace, para routers propios.'
			}
		}
	],
	propsNote: {
		en: 'SidebarHeader also accepts id, disabled, aria-label, aria-haspopup, aria-expanded, aria-controls, onkeydown and class.',
		es: 'SidebarHeader también acepta id, disabled, aria-label, aria-haspopup, aria-expanded, aria-controls, onkeydown y class.'
	},
	moreProps: [{ title: 'SidebarHeader', props: HEADER_PROPS }]
} satisfies Doc<AppShellProps>;
