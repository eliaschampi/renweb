import { loadDemo } from '$lib/docs/demos';
import { langOf } from '$lib/i18n';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data, params }) => {
	const lang = langOf(params.lang);
	const previews = await Promise.all(
		data.previews.map(async ({ path, slug, demo, frame, bare }) => ({
			path,
			slug,
			bare,
			frame: frame ? demo : undefined,
			Demo: demo && !frame ? await loadDemo(lang, `${slug}/${demo}`) : undefined
		}))
	);
	return { previews: new Map(previews.map((preview) => [preview.path as string, preview])) };
};
