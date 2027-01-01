import { catalogDemos } from '$lib/server/docs';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ previews: catalogDemos() });
