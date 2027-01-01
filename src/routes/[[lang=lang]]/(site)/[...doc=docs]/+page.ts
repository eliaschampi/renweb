import { loadDemo } from '$lib/docs/demos';
import { langOf } from '$lib/i18n';
import { slugOf } from '$lib/navigation';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data, params }) => {
	const lang = langOf(params.lang);
	const demos = await Promise.all(
		data.doc.sections.map(({ demo, preview, frame }) =>
			demo && preview !== false && !frame
				? loadDemo(lang, `${slugOf(params.doc)}/${demo}`)
				: undefined
		)
	);
	const playground = data.doc.play
		? await loadDemo(lang, `${slugOf(params.doc)}/Playground`)
		: undefined;
	return { ...data, demos, playground };
};
