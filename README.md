# Café Directo — Plantilla gratuita para vender café por WhatsApp

Plantilla de sitio estático para que un productor pequeño de café en México
venda directamente a sus clientes a través de WhatsApp.
Todo lo que se personaliza (nombre, historia, productos, precios, fotos, número
de WhatsApp, cómo pagar, color principal) se edita desde **una sola hoja de Google Sheets**,
sin tocar código.

> Creado para el canal educativo [Strivark](https://github.com/Strivark-IA-Content).
> Licencia MIT — úsala, compártela, mejórala.

---

## Captura de pantalla

<!-- TODO: agregar captura -->
*(captura próximamente)*

---

## ¿Para quién es?

Para familias y productores que venden café artesanal y solo quieren
recibir pedidos por WhatsApp, sin necesidad de programar ni contratar a nadie.

---

## Cómo empezar en 5 pasos

**Paso 1 — Haz tu copia de la hoja de Google**

1. Abre [esta plantilla de Google Sheets](https://docs.google.com/spreadsheets/d/1ejemplo_id_aqui) *(enlace próximamente)*.
2. En el menú, haz clic en **Archivo → Hacer una copia**.
3. La copia queda guardada en tu propio Google Drive.

**Paso 2 — Llena tus datos**

Edita las filas de tipo `config` (nombre, historia, teléfono, etc.)
y agrega tus productos en las filas de tipo `producto`.
No cambies los encabezados de las columnas.

**Paso 3 — Publica la hoja como CSV**

1. En Google Sheets, ve a **Archivo → Compartir → Publicar en la web**.
2. Elige la pestaña de tu hoja y el formato **Valores separados por comas (.csv)**.
3. Haz clic en **Publicar** y copia el enlace que aparece.

**Paso 4 — Pega el enlace en `config.js`**

Abre el archivo `config.js` con cualquier editor de texto (hasta el Bloc de notas sirve)
y reemplaza el texto entre comillas:

```js
const HOJA_URL = "PEGA_TU_ENLACE_AQUI";
```

**Paso 5 — Sube tu tienda a internet**

Recomendamos **Cloudflare Pages** (gratuito, permite uso comercial, carga rápido en México):

1. Crea una cuenta en [cloudflare.com](https://www.cloudflare.com) *(gratuita)*.
2. Ve a **Workers & Pages → Create → Pages → Direct Upload**.
   *(El menú puede mostrar Workers primero; busca la pestaña Pages.)*
3. Comprime la carpeta de tu tienda en un `.zip` y arrástrala, o selecciónala.
4. Cloudflare te da una URL del tipo `tu-tienda.pages.dev`.

¡Listo! Cuando cambies precios en la hoja, la página se actualiza sola.

---

## Manual completo

**Manual PDF:** próximamente

---

## Hosting recomendado para uso comercial

| Proveedor | Uso comercial | Plan gratis | Términos |
|---|---|---|---|
| **Cloudflare Pages** | ✅ Sí | Sin límite de tráfico para estáticos | [cloudflare.com/terms](https://www.cloudflare.com/terms/) |
| **Netlify** | ✅ Sí | ~15 GB tráfico/mes | [netlify.com/legal](https://www.netlify.com/legal/self-serve-subscription-agreement/) |
| **Render** | ✅ Sí | 5 GB tráfico/mes | [render.com/terms](https://render.com/terms) |

> GitHub Pages y el plan Hobby de Vercel **no** se recomiendan para tiendas:
> GitHub Pages prohíbe el hosting de negocios en línea y Vercel Hobby es solo para uso personal.

---

## Cómo obtener un enlace directo para tus fotos

Si guardas tus fotos en Google Drive:

1. Haz clic derecho en la foto → **Compartir → Cualquier persona con el enlace puede ver**.
2. Copia el enlace. Se verá así:
   `https://drive.google.com/file/d/ABCDEF123/view`
3. Reemplaza esa parte por:
   `https://drive.google.com/uc?id=ABCDEF123&export=download`
4. Pega esa URL en la columna `foto_url` de tu hoja.

---

## Requisitos técnicos

- HTML, CSS y JavaScript puros — sin frameworks, sin paso de compilación.
- Peso del sitio: < 300 KB sin imágenes.
- Las imágenes son enlaces externos; no se incluyen en el repositorio.
- Sin cookies de rastreo, sin analítica, sin base de datos.

---

## Licencia

[MIT](LICENSE) — libre para uso personal y comercial.

---

Hecho por [Azahid García](https://github.com/AzahidGarcia)
