import { langOf } from '$lib/i18n';
import { DOC_ITEMS, slugOf } from '$lib/navigation';
import { loadDocView } from '$lib/server/docs';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	DOC_ITEMS.flatMap(({ path }) => {
		const doc = path.slice(1);
		return [{ doc }, { doc, lang: 'es' }];
	});

export const load: PageServerLoad = async ({ params }) => ({
	path: `/${params.doc}`,
	doc: await loadDocView(slugOf(params.doc), langOf(params.lang))
});
