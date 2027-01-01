import { demoPath, previewPath } from '$lib/docs/demos';
import type { Doc, DocView, PlayControl } from '$lib/docs/types';
import type { Lang } from '$lib/i18n';
import { COMPONENTS, DOC_ITEMS, EXAMPLES, slugOf } from '$lib/navigation';

/**
 * Prosa y código de la documentación. Viven solo en el servidor: cada página
 * prerenderizada recibe su idioma como datos, y el cliente nunca carga el resto.
 */
const DOCS = import.meta.glob<Doc>('/src/lib/docs/pages/*.ts', { eager: true, import: 'default' });

const SOURCES: Record<Lang, Record<string, () => Promise<string>>> = {
	en: import.meta.glob<string>('/src/lib/demos/**/*.svelte', { query: '?raw', import: 'default' }),
	es: import.meta.glob<string>('/src/lib/demos-es/**/*.svelte', {
		query: '?raw',
		import: 'default'
	})
};

const docOf = (slug: string): Doc => {
	const doc = DOCS[`/src/lib/docs/pages/${slug}.ts`];
	if (!doc) throw new Error(`Falta src/lib/docs/pages/${slug}.ts`);
	return doc;
};

export const demoCode = (lang: Lang, name: string): Promise<string> =>
	SOURCES[lang][demoPath(lang, name)]();

/** Deja cada texto `{ en, es }` en el idioma pedido, esté donde esté. */
function inLanguage(value: unknown, lang: Lang): unknown {
	if (Array.isArray(value)) return value.map((item) => inLanguage(item, lang));
	if (typeof value !== 'object' || value === null) return value;
	if ('en' in value && 'es' in value) return value[lang];
	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [key, inLanguage(item, lang)])
	);
}

/** Un literal de TypeScript: `'md'`, `3` o `true`. */
const LITERAL = /'[^']+'|\b\d+\b/g;
const DEFAULT = /^('[^']+'|\d+|true|false)/;
const valueOf = (code: string) =>
	code.startsWith("'") ? code.slice(1, -1) : (JSON.parse(code) as number);

/** El control de una prop, leído de la tabla que la documenta. */
function controlOf({ props = [] }: Doc, name: string): PlayControl {
	const prop = props.find((candidate) => candidate.name === name);
	// Sin fila en la tabla es un atributo nativo de sí o no, como `disabled`.
	const options = prop?.type.match(LITERAL)?.map(valueOf);
	if (prop && !options && !prop.type.includes('boolean')) {
		throw new Error(`«${name}» no tiene opciones que probar en su tabla de props`);
	}
	// «follows level» explica el valor; «'md'» o «true, unless required» lo dicen.
	const written = prop?.default?.match(DEFAULT)?.[0];
	return { name, options, default: written && valueOf(written) };
}

/** La página en un idioma, con el código de cada demo. */
export async function loadDocView(slug: string, lang: Lang): Promise<DocView> {
	const { play, ...doc } = inLanguage(docOf(slug), lang) as Omit<DocView, 'play'> & Doc;
	const sections = doc.sections.map(async (section) => ({
		...section,
		code:
			section.demo && section.showCode !== false
				? await demoCode(lang, `${slug}/${section.demo}`)
				: undefined
	}));
	return {
		...doc,
		sections: await Promise.all(sections),
		play: play && {
			code: (await demoCode(lang, `${slug}/Playground`)).replace(
				/\s+const props\b.* = \$props\(\);/,
				''
			),
			controls: play.map((name) => controlOf(docOf(slug), name))
		}
	};
}

/** Lo que el catálogo enseña de cada componente: su primera demo. */
export const catalogDemos = () =>
	COMPONENTS.map(({ path }) => {
		const slug = slugOf(path);
		const { bare, sections } = docOf(slug);
		const [{ demo, frame, preview }] = sections;
		return { path, slug, bare, frame, demo: preview === false ? undefined : demo };
	});

/** Las demos a ventana completa, por su dirección. */
export const FULL_WINDOW = new Map([
	...EXAMPLES.map(({ path, demo }) => [previewPath('examples', slugOf(path)), `examples/${demo}`]),
	...DOC_ITEMS.flatMap(({ path }) => {
		const slug = slugOf(path);
		return docOf(slug)
			.sections.filter((section) => section.frame && section.demo)
			.map(({ demo = '' }) => [previewPath(slug, demo), `${slug}/${demo}`]);
	})
] as [string, string][]);
