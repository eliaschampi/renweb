import type { Doc } from '../types';

export default {
	importLine: `import { DriveFileGrid, DriveFileList, DriveSidebar } from '@renui/svelte';`,
	bare: true,
	use: {
		en: ['The shared files of a team', 'A picker of documents inside an app'],
		es: [
			'Los archivos compartidos de un equipo',
			'Un selector de documentos dentro de una aplicación'
		]
	},
	avoid: {
		en: ['A single attachment: use FileUpload', 'Any other list of records: use Table or List'],
		es: ['Un solo adjunto: usa FileUpload', 'Cualquier otra lista de registros: usa Table o List']
	},
	sections: [
		{
			id: 'views',
			title: { en: 'The same files, two views', es: 'Los mismos archivos, dos vistas' },
			text: {
				en: 'DriveFileGrid and DriveFileList take the same props, so changing the view is changing the component. Both only draw: what a click, a double click or a right click does is yours.',
				es: 'DriveFileGrid y DriveFileList reciben las mismas props, así que cambiar de vista es cambiar de componente. Ambos solo dibujan: lo que hace un clic, un doble clic o un clic derecho lo decides tú.'
			},
			demo: 'Views',
			links: [
				{
					label: { en: 'A whole file manager', es: 'Un gestor de archivos completo' },
					href: '/examples/files'
				}
			]
		},
		{
			id: 'sidebar',
			title: { en: 'Places and storage', es: 'Lugares y almacenamiento' },
			text: {
				en: 'DriveSidebar lists the recent files, the heavy ones and the trash. The bar turns to a warning from 80% and to danger from 95%. Leave currentScope out to hide the choice between shared and private.',
				es: 'DriveSidebar lista los archivos recientes, los pesados y la papelera. La barra avisa desde el 80 % y alerta desde el 95 %. Omite currentScope para ocultar la elección entre compartidos y privados.'
			},
			demo: 'Sidebar'
		},
		{
			id: 'upload',
			title: { en: 'Upload with progress', es: 'Subida con progreso' },
			text: {
				en: 'onupload sends one file and calls report with the share sent so far. If its promise rejects, that file stays in the list to be sent again.',
				es: 'onupload envía un archivo y llama a report con el porcentaje enviado. Si su promesa se rechaza, ese archivo queda en la lista para volver a enviarlo.'
			},
			demo: 'Upload'
		},
		{
			id: 'messages',
			title: { en: 'Its words in Spanish', es: 'Sus textos en español' },
			text: {
				en: 'The words of Drive travel apart from the rest, so that an app without files does not load them.',
				es: 'Los textos de Drive viajan aparte de los demás, para que una aplicación sin archivos no los cargue.'
			},
			snippet: {
				label: '+layout.svelte',
				code: `<script lang="ts">
	import { renEs, setRenLocale } from '@renui/svelte';
	import { renDriveEs } from '@renui/svelte/drive';

	setRenLocale({
		locale: 'es-PE',
		messages: { ...renEs, ...renDriveEs }
	});
</script>`
			}
		}
	],
	moreProps: [
		{
			title: 'DriveFileGrid, DriveFileList',
			props: [
				{
					name: 'files',
					type: 'DriveFileItem[]',
					text: { en: 'What to draw, in order.', es: 'Lo que se dibuja, en orden.' }
				},
				{
					name: 'selectedFiles',
					type: 'string[]',
					text: { en: 'Codes of the chosen files.', es: 'Códigos de los archivos elegidos.' }
				},
				{
					name: 'isTrash',
					type: 'boolean',
					default: 'false',
					text: {
						en: 'Shows when each file was deleted.',
						es: 'Muestra cuándo se eliminó cada archivo.'
					}
				},
				{
					name: 'onfileclick, onfiledblclick',
					type: '(file) => void',
					text: { en: 'Choose it and open it.', es: 'Elegirlo y abrirlo.' }
				},
				{
					name: 'onfilecontextmenu',
					type: '(event, file) => void',
					text: { en: 'Where to open your Context menu.', es: 'Donde abrir tu menú Context.' }
				},
				{
					name: 'onfiledragstart, onfiledragend, onfiledrop',
					type: '(event, file) => void',
					text: { en: 'To move files to a folder.', es: 'Para mover archivos a una carpeta.' }
				}
			]
		},
		{
			title: 'DriveFileUploader',
			props: [
				{
					name: 'open',
					type: 'boolean',
					text: { en: 'Whether it is open, bindable.', es: 'Si está abierto, enlazable con bind.' }
				},
				{
					name: 'onupload',
					type: '(file, report) => Promise<void>',
					text: { en: 'Sends one file.', es: 'Envía un archivo.' }
				},
				{
					name: 'oncomplete',
					type: '({ uploaded, failed }) => void',
					text: { en: 'Runs when the queue ends.', es: 'Se ejecuta al terminar la cola.' }
				}
			]
		},
		{
			title: 'DriveFilePreview',
			props: [
				{
					name: 'open, file',
					type: 'boolean, DriveFileItem | null',
					text: {
						en: 'The dialog that shows a picture, a video or a document.',
						es: 'El diálogo que muestra una imagen, un vídeo o un documento.'
					}
				},
				{
					name: 'serveUrl',
					type: '(code, options) => string',
					text: {
						en: 'Address of a file on your server. The grid takes it too, for its thumbnails.',
						es: 'Dirección de un archivo en tu servidor. La cuadrícula también la recibe, para sus miniaturas.'
					}
				}
			]
		}
	]
} satisfies Doc;
