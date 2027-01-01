# RenUI · sitio público de RenUI

**[Explorar el sitio](https://eliaschampi.github.io/renweb/)** · [Biblioteca](https://github.com/eliaschampi/renui) · [npm](https://www.npmjs.com/package/@renui/svelte) · [Contribuir](./CONTRIBUTING.md)

RenUI es una biblioteca open source de componentes **Svelte 5**, contratos TypeScript, tokens semánticos y clases de composición. Este repositorio contiene su documentación pública: guía, fundamentos, una página por componente y pantallas completas que se pueden usar, construidas con el paquete publicado en npm.

## Usar RenUI en tu aplicación

```bash
bun add @renui/svelte @lucide/svelte
```

Importa los estilos una sola vez en la raíz de tu aplicación. Los iconos se pasan como componentes de `@lucide/svelte`.

```svelte
<script lang="ts">
	import '@renui/svelte/styles';
	import { Button, Card, Input } from '@renui/svelte';

	let name = $state('Mi proyecto');
</script>

<Card title="Mi primera interfaz" spaced>
	<div class="ren-stack ren-stack--md">
		<Input bind:value={name} label="Nombre" />
		<Button variant="filled" disabled={!name.trim()}>Continuar</Button>
	</div>
</Card>
```

Consulta [Empezar](https://eliaschampi.github.io/renweb/getting-started), la [referencia de componentes](https://github.com/eliaschampi/renui/blob/main/docs/COMPONENTS.md) y las [notas de migración](https://github.com/eliaschampi/renui/blob/main/docs/UPGRADE.md). Los contratos de la biblioteca viven en `renui`; este sitio los consume.

## Qué encontrarás

El sitio está en inglés en la raíz y en español bajo `/es`.

| Sección     | Propósito                                                                                |
| ----------- | ---------------------------------------------------------------------------------------- |
| Inicio      | Qué ofrece RenUI, su instalación y sus pantallas en vivo con tu marca                    |
| Guía        | Primeros pasos, tema y marca, colores, tipografía y layout                               |
| Componentes | Catálogo y una página por componente: variantes para probar, demos, código y props       |
| Marcos      | `AppShell`, `Workspace`, `Toolbar` y `PageSidebar` a pantalla completa, también en móvil |
| Ejemplos    | Nueve pantallas de una misma empresa: resumen, pedidos, archivos, editor, tienda…        |

Los datos son ficticios. Los formularios permanecen en el navegador; no hay cuentas, envíos ni persistencia en un servidor.

## Desarrollar este sitio

Requisitos: **Bun 1.5**, en la versión que declara `packageManager`. CI usa la misma.

```bash
git clone https://github.com/eliaschampi/renweb.git renweb
cd renweb
bun install --frozen-lockfile
bun run dev
```

El servidor abre en `http://localhost:5174`. Comandos disponibles:

| Comando           | Resultado                                          |
| ----------------- | -------------------------------------------------- |
| `bun run dev`     | Desarrollo con recarga automática                  |
| `bun run format`  | Formato del proyecto                               |
| `bun run lint`    | Lint y verificación de formato                     |
| `bun run check`   | TypeScript, Svelte y diagnósticos de accesibilidad |
| `bun run build`   | Sitio prerenderizado en `build/`                   |
| `bun run preview` | Vista previa del build en `http://localhost:4173`  |

### Versión de la biblioteca

`bun.lock` fija la versión instalada. El sitio lee su versión y requisito de Svelte desde el `package.json` de ese paquete al compilar; no mantiene una segunda versión manual en la interfaz.

```bash
bun pm ls | grep @renui/svelte
# Después de revisar las notas de migración:
bun update @renui/svelte --latest
bun run lint
bun run check
bun run build
```

Para revisar cambios de RenUI antes de publicar la siguiente versión, usa el checkout
hermano de `renui` ya empaquetado:

```bash
bun run --cwd ../renui package
ln -sfn ../../../renui node_modules/@renui/svelte
bun run check
PAGES_BASE_PATH=/renweb bun run build
bun run dev
```

El enlace es local: CI continúa usando la versión publicada del lockfile. Tras publicar
una versión nueva de RenUI, actualiza el paquete y el lockfile antes de desplegar el
sitio. Para volver a la dependencia publicada, ejecuta `bun install --frozen-lockfile`.

`private: true` evita publicar el sitio como otro paquete npm. El código del sitio es público y tiene licencia MIT; el paquete distribuido es `@renui/svelte`.

## Publicación

[GitHub Actions](./.github/workflows/deploy.yml) valida formato, tipos y build en los pull requests. Los pushes a `main` y las ejecuciones manuales también publican en Pages. Los pull requests no despliegan.

En **Settings → Pages**, selecciona **Source: GitHub Actions**. El workflow obtiene de Pages la base y URL reales; también funcionan un cambio de nombre del repositorio o un dominio personalizado. No requiere un backend.

Para verificar localmente la ruta de producción:

```bash
PAGES_BASE_PATH=/renweb bun run build
PAGES_BASE_PATH=/renweb bun run preview
# Abrir http://localhost:4173/renweb/
```

En otros hosts estáticos, sirve `build/`. Para construir en una base o dominio diferentes, declara `PAGES_BASE_PATH` y `PAGES_SITE_URL` antes del build; esta última define las URLs canónicas y los metadatos para compartir.

## Estructura y responsabilidades

```text
.github/workflows/deploy.yml   Validación y publicación en GitHub Pages
scripts/translate-demos.mjs    Genera las demos en español desde el glosario
src/app.html                   Documento base; el idioma se inyecta por página
src/hooks.server.ts            Idioma del documento al prerenderizar
src/params/                    Rutas válidas: idioma y secciones de documentación
src/lib/
  i18n.ts                      Idiomas, enlaces y tipo Text
  navigation.ts                Única fuente de páginas, grupos e iconos
  moved.ts                     Direcciones antiguas y adónde llevan
  brand.svelte.ts              Color de marca elegido durante la visita
  light.css                    La luz tras el vidrio, en un solo tono; la guía enseña este fichero
  Frame.svelte                 Pantalla completa en un iframe, con ancho de escritorio, tableta o móvil
  CodeBlock.svelte             Código seleccionable y copia
  demos/<página>/              Demos reales en inglés; `Playground.svelte` prueba las variantes
  demos/examples/              Las nueve pantallas y su marco común, `Shell.svelte`
  demos/es.json                Glosario con el que se traducen todas
  demos-es/                    Generado, no se versiona
  docs/pages/                  La prosa, las secciones y las props de cada página, en datos
  docs/DocPage.svelte          La plantilla que las muestra
  server/docs.ts               Prosa y código: solo llegan como datos prerenderizados
src/routes/[[lang=lang]]/      Todas las páginas, en ambos idiomas
  (site)/                      Documentación: cabecera, índice y pie
  preview/[slug]/[demo]/       Una demo sola, a pantalla completa
  [moved=moved]/               Redirecciones
```

Usamos Svelte 5 runes, TypeScript estricto y componentes, clases y tokens públicos de RenUI. No copiamos componentes internos de la biblioteca ni añadimos otro sistema CSS. Cada demo es un componente real, escrito una vez en inglés: la vista previa, el código mostrado y su versión en español salen del mismo fichero.

## Contribuciones y licencia

Para mejorar este sitio, consulta [CONTRIBUTING.md](./CONTRIBUTING.md). Para cambiar un componente, token o contrato público, contribuye en [renui](https://github.com/eliaschampi/renui).

[MIT](./LICENSE) © Elias Champi.
