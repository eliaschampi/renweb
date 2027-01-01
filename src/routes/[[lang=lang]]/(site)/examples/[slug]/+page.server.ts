import { error } from '@sveltejs/kit';
import { langOf } from '$lib/i18n';
import { EXAMPLES, slugOf } from '$lib/navigation';
import { demoCode } from '$lib/server/docs';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	EXAMPLES.flatMap(({ path }) => [{ slug: slugOf(path) }, { slug: slugOf(path), lang: 'es' }]);

export const load: PageServerLoad = async ({ params }) => {
	const example = EXAMPLES.find(({ path }) => slugOf(path) === params.slug);
	if (!example) error(404);

	// Las pantallas de la misma aplicación comparten su marco.
	const code = await demoCode(langOf(params.lang), `examples/${example.demo}`);
	const files = code.includes("'./Shell.svelte'") ? [example.demo, 'Shell'] : [example.demo];
	return {
		slug: params.slug,
		files: await Promise.all(
			files.map(async (name) => ({
				label: `${name}.svelte`,
				code: await demoCode(langOf(params.lang), `examples/${name}`)
			}))
		)
	};
};
