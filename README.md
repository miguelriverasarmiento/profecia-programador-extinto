# La profecía del programador extinto

Línea del tiempo editorial sobre las predicciones de CEO y figuras de la tecnología que anunciaron la desaparición de los programadores desde la llegada de ChatGPT (noviembre de 2022) hasta noviembre de 2026.

La tesis del sitio: la IA automatizó buena parte de la escritura de código, pero no eliminó la profesión. El relato de la desaparición coincidió con los intereses comerciales de quienes vendían la herramienta que supuestamente iba a sustituir a los programadores.

## Stack

- Next.js 16 (App Router, Server Components)
- React 19 + TypeScript
- CSS global propio, sin Tailwind ni librerías de UI
- Fraunces, Archivo e IBM Plex Mono (Google Fonts)
- Imagen Open Graph generada con `next/og`

## Diseño

El sitio se plantea como un **expediente contable**: papel verdoso rayado, tinta casi negra, un rojo de sello y una línea de margen que hace de eje de la cronología. La portada resume el saldo de promesas; la cronología se lee como un registro con fechas, sellos de veredicto y cifras en columna; los intereses, como un libro de cuentas. Sin tarjetas redondeadas, sin degradados, sin animaciones de entrada salvo la estampación del tampón.

## Desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

Comprobación de tipos:

```bash
npm run typecheck
```

## Contenido

- `data/timeline.ts`: hitos, citas, contrastes, métricas, plazos originales, veredictos y enlaces.
- `data/incentives.ts`: empresas, qué venden y qué incentivo tenía cada relato.
- `data/sources.ts`: fuentes numeradas.
- `app/page.tsx`: composición editorial.
- `app/globals.css`: sistema visual y responsive.

Corte de datos: **19 de noviembre de 2026**.

Para que las URLs absolutas de Open Graph apunten al dominio real, define `NEXT_PUBLIC_SITE_URL` antes del build:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com npm run build
```

## Versión anterior

`legacy/` contiene la primera versión estática del proyecto (`index.html`, `styles.css`, `script.js`). No forma parte del build de Next.js; se conserva como referencia.

## Nota

La tesis es crítica con el hype, no una acusación de fraude. Varias de las empresas citadas hacen productos útiles y sus datos son valiosos. El problema señalado es tomar una proyección comercial como una ley de la física.
