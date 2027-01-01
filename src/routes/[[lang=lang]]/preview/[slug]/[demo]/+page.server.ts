import { error } from '@sveltejs/kit';
import { FULL_WINDOW } from '$lib/server/docs';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	[...FULL_WINDOW.keys()].flatMap((path) => {
		const [, , slug, demo] = path.split('/');
		return [
			{ slug, demo },
			{ slug, demo, lang: 'es' }
		];
	});

export const load: PageServerLoad = ({ params }) => {
	const name = FULL_WINDOW.get(`/preview/${params.slug}/${params.demo}`);
	if (!name) error(404);
	return { name };
};
