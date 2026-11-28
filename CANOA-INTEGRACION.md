# Natura Homes — integración Canoa Aventura

Copia las carpetas `src`, `messages` y `public` sobre el proyecto original o utiliza el ZIP completo. No reemplaces la carpeta `.git`.

## Fotografías
Reemplaza cada `hero.webp` (marcador gráfico provisional, no fotografía) con una foto real. Agrega opcionalmente `gallery-01.webp` a `gallery-05.webp`; solo se muestran si existen al compilar. No necesitas editar código. Formato WebP, hero vertical 4:5 recomendado; galería horizontal o vertical. Verifica que las imágenes correspondan a la actividad y estén autorizadas.

## Rutas
- `/en/concierge/` y `/es/concierge/`
- `/en/concierge/category/curated-combinations/` y equivalente en español
- Cada tour: `/en/concierge/<slug>/` y equivalente en español.

- `safari-float-raft/` — Safari en balsa por el río Peñas Blancas
- `safari-float-kayak/` — Safari en kayak por el río Peñas Blancas
- `white-water-rafting/` — Rafting en el río Sarapiquí
- `cano-negro/` — Safari en bote por Caño Negro
- `arenal-volcano-trails/` — Senderos del volcán Arenal · El Silencio
- `hanging-bridges/` — Puentes colgantes del bosque lluvioso
- `rio-celeste/` — Caminata a Río Celeste
- `jungle-trekking/` — Senderismo y cultura en el bosque
- `volcano-expedition-national-park/` — Parque Nacional Volcán Arenal
- `sloth-tour/` — Observación de perezosos
- `nocturnal-wildlife-tour/` — Caminata nocturna por el bosque
- `arenal-lake-kayak/` — Kayak en el lago Arenal
- `mini-combo-01/` — Volcán Arenal y catarata
- `mini-combo-02/` — Puentes colgantes y catarata
- `mini-combo-03/` — Safari en río y catarata
- `mini-combo-04/` — Chocolate y catarata
- `mini-combo-05/` — Descubrimiento privado del Arenal
- `arenal-full-day/` — La experiencia completa del Arenal
- `twilight/` — Vida silvestre al atardecer
- `cano-negro-private-boat/` — Bote privado en Caño Negro

Todas las carpetas están bajo `public/images/experiences/canoa-aventura/`.

## Criterios y pendientes
- 20 fichas (7 combinaciones y 13 actividades/variantes). Se reutilizan los slugs de los dos tours genéricos ya existentes: `volcano-expedition-national-park` y `nocturnal-wildlife-tour`. El resto del catálogo permanece intacto.
- Las tarifas de Canoa no están en el código; se mantienen las tarifas de otros proveedores ya existentes, sin alterar acuerdos previos. El formulario y WhatsApp son de consulta, no checkout.
- Se usan horarios del tarifario 2027 donde están claros; rafting y horarios nocturnos difieren del booklet. Confirmar los horarios exactos, edades no especificadas y condiciones infantiles antes de reservar. El kayak en Lago Arenal figura en 2026, no en 2027, y su ficha advierte esta limitación. El alquiler de bote se presenta sin atribuirle transporte ni guía incluidos.
- Las modalidades privadas y termales son opciones de consulta, no reservas confirmadas. Los horarios son los de la salida regular, salvo que se indique otra cosa; las modalidades alternativas pueden variar.
- El mínimo de Jungle Trekking regular es 4 participantes; privado consultar.
- No se han incorporado enlaces de afiliación todavía.
- No se publicaron cambios en GitHub. Para probar localmente: `npm ci`, `npm run typecheck`, `npm run build`.
