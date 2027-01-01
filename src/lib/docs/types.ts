import type { Text } from '$lib/i18n';

export interface DocSection {
	/** Ancla de la sección. */
	id: string;
	title: Text;
	text: Text;
	/** Fichero de `src/lib/demos/{slug}/`, sin extensión. */
	demo?: string;
	/** La demo ocupa una ventana entera: se ejecuta en un marco propio. */
	frame?: boolean;
	/** `false` oculta el código de una demo que solo ilustra. */
	showCode?: boolean;
	/** `false` muestra solo el código: un fichero del proyecto o una API que aquí no existe. */
	preview?: boolean;
	/** Código sin demo, como el CSS de la aplicación. */
	snippet?: { label: string; code: string };
	/** Dónde seguir: una ruta del sitio (`/…`) o una dirección completa. */
	links?: { label: Text; href: string }[];
}

export interface DocProp<Props> {
	name: Extract<keyof Props, string>;
	type: string;
	default?: string;
	text: Text;
}

export interface DocPropGroup {
	title: string;
	props: { name: string; type: string; default?: string; text: Text }[];
}

export interface Doc<Props = Record<string, unknown>> {
	/** Línea de importación que encabeza la página. */
	importLine?: string;
	/** Las demos traen su propia superficie, como `Card` o `Table`: no se les pone otra debajo. */
	bare?: boolean;
	use?: { en: string[]; es: string[] };
	avoid?: { en: string[]; es: string[] };
	/**
	 * Props que se prueban en vivo sobre `src/lib/demos/{slug}/Playground.svelte`.
	 * Sus opciones salen del `type` que cada una declara en `props`.
	 */
	play?: Extract<keyof Props, string>[];
	sections: DocSection[];
	props?: DocProp<Props>[];
	/** Atributos nativos que también acepta, además de las props listadas. */
	propsNote?: Text;
	/** Tablas de las piezas que acompañan al componente, como `DropdownItem`. */
	moreProps?: DocPropGroup[];
}

/** El mismo dato en un solo idioma. */
type InOneLanguage<T> = T extends Text
	? string
	: T extends { en: string[]; es: string[] }
		? string[]
		: T extends (infer Item)[]
			? InOneLanguage<Item>[]
			: T extends object
				? { [Key in keyof T]: InOneLanguage<T[Key]> }
				: T;

export type ControlValue = string | number | boolean;

/** Un control del área de pruebas: una elección entre `options`, o un sí o no cuando no las hay. */
export interface PlayControl {
	name: string;
	options?: (string | number)[];
	default?: ControlValue;
}

/** Una página en un solo idioma y con el código de sus demos, tal como llega al navegador. */
export type DocView = Omit<InOneLanguage<Doc>, 'sections' | 'play'> & {
	sections: (InOneLanguage<DocSection> & { code?: string })[];
	play?: { code: string; controls: PlayControl[] };
};
export type DocSectionView = DocView['sections'][number];
export type DocPropView = InOneLanguage<DocPropGroup>['props'][number];
