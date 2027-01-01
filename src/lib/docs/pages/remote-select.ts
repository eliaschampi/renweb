import type { Doc } from '../types';

export default {
	importLine: `import { RemoteSelect } from '@renui/svelte';`,
	use: {
		en: ['Lists too long to load at once', 'Searching records on your server'],
		es: ['Listas demasiado largas para cargarlas de una vez', 'Buscar registros en tu servidor']
	},
	avoid: {
		en: ['Lists you already have in the page: use Select'],
		es: ['Listas que ya tienes en la página: usa Select']
	},
	sections: [
		{
			id: 'basic',
			title: { en: 'Search on your server', es: 'Busca en tu servidor' },
			text: {
				en: 'It calls your endpoint as people type and shows the results. This site has no server, so here every search ends in the error message people would see. For every field prop, see Select.',
				es: 'Llama a tu endpoint mientras se escribe y muestra los resultados. Este sitio no tiene servidor, así que aquí cada búsqueda termina en el mensaje de error que vería una persona. Para las props del campo, consulta Select.'
			},
			demo: 'Basic'
		}
	]
} satisfies Doc;
