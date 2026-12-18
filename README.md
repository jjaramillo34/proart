# Salones de Ambato

Sitio de los salones de belleza de Ambato (Ficoa y alrededores). Next.js + Once UI.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Añadir fotos

Portada: `public/fotos/<salon>.jpeg` (`amelia`, `nicols`, `antonio_blanco`, `eve_linda`).
Galería: más fotos dentro de `public/fotos/<salon>/` (`antonio-blanco`, `eve-linda` con guion).
Si el recorte no muestra el letrero, ajusta `encuadre` en `src/resources/salones.ts`.
`fotos-originales/` guarda las fotos sin recortar y no se publica en el sitio.
Formatos: jpg, png, webp o avif. Las HEIC del iPhone hay que convertirlas antes:
`sips -s format jpeg foto.heic --out foto.jpg`.

Las páginas son estáticas: después de añadir fotos hay que volver a hacer `npm run build`.

## Añadir o editar un salón

Edita `src/resources/salones.ts`. Teléfono, WhatsApp, Instagram, horario, descripción y
servicios son opcionales y solo aparecen si existen. Quita `porConfirmar` cuando el local
confirme sus datos. El texto sobre el mapa está en `src/app/page.tsx`.

## Encuesta

Los resultados de la encuesta PROART están en `src/resources/encuestas.ts` y se muestran en `/encuesta`
y en la ficha de cada salón que aparece en el sitio (campo `salon`). Para sumar un negocio encuestado
como salón con ficha y mapa, agrégalo en `src/resources/salones.ts` y pon su slug en `salon`.
No se publican los nombres de las personas encuestadas ni los RUC.
