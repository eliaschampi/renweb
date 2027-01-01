import { redirect } from '@sveltejs/kit';
import { langOf, link } from '$lib/i18n';
import { MOVED } from '$lib/moved';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	Object.keys(MOVED).flatMap((moved) => [{ moved }, { moved, lang: 'es' }]);

export const load: PageServerLoad = ({ params }) =>
	redirect(308, link(MOVED[params.moved], langOf(params.lang)));
