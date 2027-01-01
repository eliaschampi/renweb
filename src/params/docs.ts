import type { ParamMatcher } from '@sveltejs/kit';
import { DOC_ITEMS } from '$lib/navigation';

/** Rutas con datos en `src/lib/docs/pages`: el resto de direcciones no existe. */
export const match: ParamMatcher = (param) => DOC_ITEMS.some(({ path }) => path === `/${param}`);
