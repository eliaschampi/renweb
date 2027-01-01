import type { FileUploadProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { FileUpload } from '@renui/svelte';`,
	use: {
		en: ['Choosing files with drag and drop', 'Showing the state of each upload'],
		es: ['Elegir archivos arrastrando y soltando', 'Mostrar el estado de cada subida']
	},
	avoid: {
		en: ['A plain file field in a simple form'],
		es: ['Un campo de archivo simple en un formulario sencillo']
	},
	play: ['multiple', 'disabled'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Choose files', es: 'Elegir archivos' },
			text: {
				en: 'Keep the list with bind:files, and limit the type and size. RenUI validates and shows the files; uploading them is up to your app.',
				es: 'Guarda la lista con bind:files y limita el tipo y el tamaño. RenUI valida y muestra los archivos; subirlos corresponde a tu aplicación.'
			},
			demo: 'Basic'
		},
		{
			id: 'checked',
			title: { en: 'Your own rules', es: 'Tus propias reglas' },
			text: {
				en: 'validateFile returns what is wrong, or null. The file does not enter the list and oninvalid receives the message.',
				es: 'validateFile devuelve qué está mal, o null. El archivo no entra en la lista y oninvalid recibe el mensaje.'
			},
			demo: 'Checked'
		}
	],
	props: [
		{
			name: 'files',
			type: 'FileUploadFile[]',
			default: '[]',
			text: { en: 'Files, bindable.', es: 'Archivos, enlazable con bind.' }
		},
		{ name: 'accept', type: 'string', text: { en: 'Allowed types.', es: 'Tipos permitidos.' } },
		{
			name: 'multiple',
			type: 'boolean',
			default: 'false',
			text: { en: 'Allows several files.', es: 'Permite varios archivos.' }
		},
		{
			name: 'maxSize',
			type: 'number',
			default: '0',
			text: { en: 'Limit in bytes.', es: 'Límite en bytes.' }
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			text: { en: 'Disables it.', es: 'Lo deshabilita.' }
		},
		{
			name: 'validateFile',
			type: '(file: File) => string | null',
			text: { en: 'Your own validation.', es: 'Tu propia validación.' }
		},
		{
			name: 'onchange',
			type: '(files: FileUploadFile[]) => void',
			text: { en: 'Runs when the list changes.', es: 'Se ejecuta al cambiar la lista.' }
		},
		{
			name: 'onremove',
			type: '(fileId: string) => void',
			text: { en: 'Runs when a file is removed.', es: 'Se ejecuta al quitar un archivo.' }
		},
		{
			name: 'oninvalid',
			type: '(message: string, file: File) => void',
			text: {
				en: 'Runs when validation rejects a file.',
				es: 'Se ejecuta cuando la validación rechaza un archivo.'
			}
		},
		{
			name: 'maxSizeErrorMessage',
			type: '(file: File, maxSize: number) => string',
			text: {
				en: 'Builds the message for a file over maxSize.',
				es: 'Crea el mensaje para un archivo que supera maxSize.'
			}
		}
	],
	propsNote: {
		en: 'Also accepts placeholderText, hintText, addMoreText and class; texts default to the active locale.',
		es: 'También acepta placeholderText, hintText, addMoreText y class; los textos usan el idioma activo por defecto.'
	}
} satisfies Doc<FileUploadProps>;
