import type { LoadingProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Loading } from '@renui/svelte';`,
	use: {
		en: ['Waiting for something with an unknown layout', 'A whole panel that is loading'],
		es: ['Esperar algo de disposición desconocida', 'Un panel completo que está cargando']
	},
	avoid: {
		en: ['Content with a known shape: use Skeleton', 'A button at work: use its loading prop'],
		es: ['Contenido de forma conocida: usa Skeleton', 'Un botón trabajando: usa su prop loading']
	},
	play: ['color', 'size'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Size, color and text', es: 'Tamaño, color y texto' },
			text: {
				en: 'Add text to say what is being loaded.',
				es: 'Añade text para decir qué se está cargando.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			text: { en: 'Size.', es: 'Tamaño.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Semantic color.', es: 'Color semántico.' }
		},
		{
			name: 'text',
			type: 'string',
			default: "''",
			text: { en: 'Text under it.', es: 'Texto debajo.' }
		},
		{
			name: 'children',
			type: 'Snippet',
			text: {
				en: 'Rich status text, replacing text.',
				es: 'Texto de estado enriquecido, en lugar de text.'
			}
		}
	],
	propsNote: {
		en: 'Also accepts class.',
		es: 'También acepta class.'
	}
} satisfies Doc<LoadingProps>;
