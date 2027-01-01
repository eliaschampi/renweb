# Contribuir a RenUI

Gracias por ayudar a mejorar RenUI. Las propuestas, correcciones de documentación y ejemplos reproducibles son bienvenidos.

## Elige el repositorio

- **[renweb](https://github.com/eliaschampi/renweb)**: este sitio, sus textos, navegación, ejemplos y publicación.
- **[renui](https://github.com/eliaschampi/renui)**: componentes Svelte, contratos de props, tokens, accesibilidad interna y paquete npm.

Antes de un cambio amplio, abre un issue que describa el problema y el resultado esperado. Para un defecto, incluye versiones de RenUI y Svelte, pasos mínimos, comportamiento esperado y observado; añade una captura cuando ayude a entenderlo.

## Trabaja en el sitio

Sigue la instalación del [README](./README.md). Conserva SvelteKit, Svelte 5 runes y TypeScript estricto. Los componentes, clases y tokens públicos de RenUI son el sistema visual de este proyecto: no copies su implementación ni introduzcas un segundo framework CSS.

- Todo texto visible existe en inglés y español: usa el tipo `Text` o un objeto `COPY` por idioma.
- Usa `navigation.ts` para páginas y descripciones, `site.ts` para enlaces públicos y `link()` para rutas internas.
- Escribe cada demo una vez, en inglés, en `src/lib/demos/`, y añade sus textos a `es.json`. El build falla si falta alguno. El texto mixto con `{expresiones}` debe ir en una cadena o en su propio elemento.
- Usa antes componentes, utilidades y patrones de RenUI que CSS propio. Un bloque `<style>` debe justificar qué no ofrece la biblioteca.
- Usa `asset()` de SvelteKit para recursos locales.
- Prefiere demostraciones pequeñas con estados vacíos, validación y feedback observables.
- Identifica los datos ficticios y el alcance local de las interacciones. No simules que hay una operación de servidor.
- Mantén los ejemplos copiables y sus imports válidos para el paquete publicado.
- No dependas de servicios de imágenes externos para una demostración esencial.
- Actualiza la documentación que describa el comportamiento modificado.

### Añadir contenido

- **Una demo.** Crea `src/lib/demos/<página>/<Nombre>.svelte` y nómbrala en una sección de `src/lib/docs/pages/<página>.ts`. Con `frame: true` se abre a pantalla completa en un iframe: es lo que necesitan los marcos de aplicación.
- **Las variantes de un componente.** Escribe `Playground.svelte` con `{...props}` y enumera en `play` las props que se pueden cambiar. Sus opciones salen de la tabla de props de la página, así que no se repiten.
- **Un componente.** Añade su página en `src/lib/docs/pages/` y su entrada en `navigation.ts`.
- **Una pantalla de ejemplo.** Créala en `src/lib/demos/examples/` y añádela a `EXAMPLES` en `navigation.ts`. Solo merece la pena si enseña una composición que aún no está.
- **Una página que cambia de dirección.** Anótala en `moved.ts` para no romper los enlaces antiguos.

La estructura actual es suficiente para este sitio. Añade un archivo o abstracción cuando tenga una responsabilidad concreta; evita capas genéricas y páginas vacías para funciones futuras.

## Verifica tu cambio

```bash
bun run format
bun run lint
bun run check
PAGES_BASE_PATH=/renweb bun run build
git diff --check
```

Para cambios visuales, revisa escritorio y móvil, los temas claro y oscuro, navegación con teclado y rutas directas. Para overlays, comprueba apertura, Escape, foco y retorno al disparador. Para formularios y tablas, prueba validación, restablecimiento, búsqueda sin resultados y paginación.

Si cambias código de ejemplo, verifica que compile y que represente la API instalada. Si actualizas RenUI, revisa sus [notas de migración](https://github.com/eliaschampi/renui/blob/main/docs/UPGRADE.md) y conserva `bun.lock` en el cambio.

## Envía un pull request

Describe el problema y el comportamiento resultante. Incluye las comprobaciones ejecutadas y capturas cuando el cambio sea visual. Mantén el diff enfocado para que pueda revisarse con claridad.

Los pull requests ejecutan validación sin publicar. El despliegue ocurre desde `main` una vez integrado el cambio.

## Licencia

El proyecto se distribuye bajo [MIT](./LICENSE). Conserva los avisos de licencia aplicables al código o recursos que aportes.
