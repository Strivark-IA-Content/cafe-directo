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

![Vista de la tienda en móvil](manual/capturas/01_pagina_inicio.png)

---

## ¿Para quién es?

Para familias y productores que venden café artesanal y solo quieren
recibir pedidos por WhatsApp, sin necesidad de programar ni contratar a nadie.

---

## Cómo empezar

**Paso 1 — Crea tu hoja con la plantilla**

1. Descarga [plantilla-tienda.csv](https://github.com/Strivark-IA-Content/cafe-directo/releases/latest/download/plantilla-tienda.csv).
   No la abras con Excel ni Numbers antes de importarla.
2. Abre **sheets.new** con tu cuenta de Google y ponle nombre.
3. Ve a **Archivo → Importar → Subir** y arrastra el CSV.
4. En la ventana de importación elige: *Importar ubicación → Reemplazar hoja de cálculo*, *Tipo de separador → Detectar automáticamente*, y **desmarca** *Convertir el texto en números, fechas y fórmulas*.
5. Haz clic en **Importar datos**.

La hoja es tuya y vive en tu cuenta. Nosotros no vemos tus datos.

**Paso 2 — Llena tus datos**

Edita las filas de tipo `config` (nombre, historia, teléfono, etc.)
y agrega tus productos en las filas de tipo `producto`.
No cambies los encabezados de las columnas.

**Paso 3 — Publica la hoja como CSV**

1. En Google Sheets, ve a **Archivo → Compartir → Publicar en la web**.
2. Elige la pestaña de tu hoja y el formato **Valores separados por comas (.csv)**.
3. Haz clic en **Publicar** y copia el enlace que aparece.

**Paso 4 — Descarga tu tienda**

Descarga el paquete listo para usar:

**[Descargar cafe-directo-tienda.zip](https://github.com/Strivark-IA-Content/cafe-directo/releases/latest/download/cafe-directo-tienda.zip)**

Descomprime el archivo. Dentro verás `index.html`, `config.js` y las carpetas `css/`, `js/` y `datos/`.

**Paso 5 — Pega el enlace en `config.js`**

Abre el archivo `config.js` con cualquier editor de texto (hasta el Bloc de notas sirve)
y pega tu enlace entre las comillas:

```js
const HOJA_URL = "";
```

No borres las comillas ni el punto y coma.

**Paso 6 — Sube tu tienda a internet**

Recomendamos **Cloudflare** (gratuito, permite uso comercial, carga rápido en México):

1. Crea una cuenta en [cloudflare.com](https://www.cloudflare.com) *(gratuita)*.
2. Ve a **Compute → Workers & Pages → Create application**.
3. Elige **Upload your static files**.
4. Arrastra tu carpeta o el `.zip`; Cloudflare lo descomprime solo.
5. Escribe el nombre de tu tienda en **Worker name** y haz clic en **Deploy**.
6. Te da una URL del tipo `tu-tienda.TU-SUBDOMINIO.workers.dev`.

¡Listo! Cuando cambies precios en la hoja, la página se actualiza sola.

---

## Manual completo

**Manual PDF:** [Descargar](manual/manual-tienda-cafe.pdf)

---

## Hosting recomendado para uso comercial

| Proveedor | Uso comercial | Plan gratis | Verificado |
|---|---|---|---|
| **Cloudflare (Workers, sitio estático)** | ✅ Sí | Sin límite de tráfico para estáticos | [cloudflare.com/terms](https://www.cloudflare.com/terms/) · sept. 2025 |
| **Netlify** | ✅ Sí | 100 GB tráfico/mes | [netlify.com/pricing](https://www.netlify.com/pricing/) · dic. 2026 |
| **Render** | ✅ Sí | 100 GB tráfico/mes | [render.com/pricing](https://render.com/pricing) · dic. 2026 |

> GitHub Pages y el plan Hobby de Vercel **no** se recomiendan para tiendas:
> GitHub Pages prohíbe el hosting de negocios en línea y Vercel Hobby es solo para uso personal.

---

## Fotos desde Google Drive

Sube tu foto a Google Drive, abre la foto, haz clic derecho →
**Compartir → Cualquier persona con el enlace puede ver → Copiar enlace**.

Pega ese enlace directamente en la columna `foto_url` de tu hoja.
La tienda convierte el enlace sola — no necesitas cambiar nada.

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

*¿Una duda o un error? Abre un reporte en [github.com/Strivark-IA-Content/cafe-directo/issues](https://github.com/Strivark-IA-Content/cafe-directo/issues)*
