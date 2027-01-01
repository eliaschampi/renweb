import type { CollapseProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Collapse } from '@renui/svelte';`,
	use: {
		en: ['Frequently asked questions', 'Secondary details that would clutter a page'],
		es: ['Preguntas frecuentes', 'Detalles secundarios que recargarían una página']
	},
	avoid: {
		en: ['Content people must always see', 'Switching between sections: use Tabs'],
		es: ['Contenido que siempre debe verse', 'Cambiar entre secciones: usa Tabs']
	},
	play: ['color', 'size', 'open', 'disabled'],
	sections: [
		{
			id: 'basic',
			title: { en: 'Show and hide', es: 'Mostrar y ocultar' },
			text: {
				en: 'A native details element opens before hydration and works with the keyboard. Use open to start expanded; panels that share a name close each other.',
				es: 'Un elemento details nativo se abre antes de la hidratación y funciona con el teclado. Usa open para empezar expandido; los paneles que comparten name se cierran entre sí.'
			},
			demo: 'Basic'
		},
		{
			id: 'accordion',
			title: { en: 'One open at a time', es: 'Uno abierto a la vez' },
			text: {
				en: 'Give the same name to several and the browser closes one when another opens. It works with no state of yours.',
				es: 'Da el mismo name a varios y el navegador cierra uno cuando otro se abre. Funciona sin estado tuyo.'
			},
			demo: 'Accordion'
		}
	],
	props: [
		{
			name: 'title',
			type: 'string',
			default: "''",
			text: { en: 'Text of the trigger.', es: 'Texto del disparador.' }
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			text: { en: 'Open state, bindable.', es: 'Estado abierto, enlazable con bind.' }
		},
		{
			name: 'color',
			type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
			default: "'primary'",
			text: { en: 'Semantic color.', es: 'Color semántico.' }
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			text: { en: 'Size.', es: 'Tamaño.' }
		},
		{
			name: 'name',
			type: 'string',
			text: {
				en: 'Panels that share a name open one at a time.',
				es: 'Los paneles que comparten name se abren de uno en uno.'
			}
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			text: { en: 'Disables the trigger.', es: 'Deshabilita el disparador.' }
		},
		{
			name: 'ontoggle',
			type: '(open: boolean) => void',
			text: { en: 'Runs when it opens or closes.', es: 'Se ejecuta al abrir o cerrar.' }
		}
	],
	propsNote: {
		en: 'Also accepts class. Panel content stays in the DOM while closed.',
		es: 'También acepta class. El contenido del panel permanece en el DOM mientras está cerrado.'
	}
} satisfies Doc<CollapseProps>;
