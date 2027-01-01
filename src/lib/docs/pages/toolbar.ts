import type { ToolbarProps } from '@renui/svelte';
import type { Doc } from '../types';

export default {
	importLine: `import { Toolbar } from '@renui/svelte';`,
	use: {
		en: ['The tools of a document or a canvas', 'Groups of buttons that belong together'],
		es: ['Las herramientas de un documento o un lienzo', 'Grupos de botones que van juntos']
	},
	avoid: {
		en: ['The actions of a page: use Heading with actions', 'Navigation: use AppShell or Tabs'],
		es: ['Las acciones de una página: usa Heading con actions', 'Navegación: usa AppShell o Tabs']
	},
	play: ['orientation'],
	sections: [
		{
			id: 'basic',
			title: { en: 'One stop for the keyboard', es: 'Una sola parada para el teclado' },
			text: {
				en: 'Tab reaches the tool that was used last, and the arrow keys reach the rest, whatever group they are in. A Divider tells one group from the next. Give every button without text an aria-label.',
				es: 'Tab llega a la herramienta usada por última vez, y las flechas recorren las demás, sea cual sea su grupo. Un Divider separa un grupo del siguiente. Da un aria-label a cada botón sin texto.'
			},
			demo: 'Basic'
		}
	],
	props: [
		{
			name: 'title',
			type: 'string',
			text: {
				en: 'What it works on, such as the name of a document. Also names the toolbar.',
				es: 'Sobre qué trabaja, como el nombre de un documento. También nombra la barra.'
			}
		},
		{
			name: 'description',
			type: 'string',
			text: {
				en: 'Beside the title: a version, a state.',
				es: 'Junto al título: una versión, un estado.'
			}
		},
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			default: "'horizontal'",
			text: { en: 'Direction.', es: 'Dirección.' }
		},
		{
			name: 'aria-label',
			type: 'string',
			text: {
				en: 'Name of the toolbar when it has no title.',
				es: 'Nombre de la barra cuando no tiene título.'
			}
		},
		{
			name: 'children',
			type: 'Snippet',
			text: {
				en: 'The tools: Button, SegmentedControl, ToggleGroup, Dropdown, Select.',
				es: 'Las herramientas: Button, SegmentedControl, ToggleGroup, Dropdown, Select.'
			}
		}
	],
	propsNote: { en: 'Also accepts class.', es: 'También acepta class.' }
} satisfies Doc<ToolbarProps>;
