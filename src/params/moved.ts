import type { ParamMatcher } from '@sveltejs/kit';
import { MOVED } from '$lib/moved';

export const match: ParamMatcher = (param) => Object.hasOwn(MOVED, param);
