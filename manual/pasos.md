# Manual: cómo poner en marcha tu tienda de café

Sigue estos pasos en orden. Cada uno tiene una acción y una descripción de lo que verás al terminar.

---

## Antes de empezar

Necesitas:
- Una cuenta de Google (Gmail)
- Una cuenta en Cloudflare (es gratis, la creas en el Paso 5)
- Tu teléfono con WhatsApp

No necesitas saber programar.

---

## Paso 1 — Haz tu copia de la hoja de Google

**Acción:**
Abre este enlace: *(enlace a la hoja de Google — próximamente)*

En el menú de arriba haz clic en **Archivo → Hacer una copia**.

Ponle el nombre que quieras, por ejemplo: `Mi tienda de café`.

Haz clic en **Hacer una copia**.

> **Lo que ves al terminar:**
> Se abre una nueva hoja de cálculo en tu Google Drive.
> En la barra de arriba dice el nombre que le pusiste.

📸 *Captura que tú debes tomar:*
> Pantalla de la hoja de Google ya copiada, mostrando las columnas
> `tipo | clave | valor | nombre | ...` y filas con datos de ejemplo.
> Guárdala como `06_hoja_google_copiada.png`.

---

## Paso 2 — Llena tus datos

**Acción:**
En la hoja, edita las filas que dicen `config` en la columna **A**.
Cambia los valores en la columna **C** (donde dice `Café de los Altos`, el número de teléfono, etc.).

Llena con tus datos:

| Qué cambiar | Columna C |
|---|---|
| Nombre de tu negocio | Pon el nombre de tu finca o familia |
| Historia | Escribe 3 a 5 líneas sobre ti |
| whatsapp | Tu número con código de país, sin espacios ni + (ejemplo: `521XXXXXXXXXX`) |
| ubicacion | Tu ciudad y estado |
| horario | Tus días y horas de atención |
| como_pagar | Cómo quieres recibir el pago (ejemplo: "Transferencia SPEI, te mando los datos") |
| modo_demo | Cambia `sí` a **`no`** |

Después edita las filas que dicen `producto` en la columna **A**.
Llena cada producto con nombre, descripción, presentación, precio y la URL de la foto.

> **Consejo para las fotos:**
> Sube tu foto a Google Drive.
> Haz clic derecho → **Compartir → Cualquier persona con el enlace puede ver**.
> Copia el enlace. Se verá así:
> `https://drive.google.com/file/d/ABCDEF123/view`
> Cámbialo a:
> `https://drive.google.com/uc?id=ABCDEF123&export=download`
> Esa es la URL que pones en la columna `foto_url`.

> **Lo que ves al terminar:**
> Las filas de productos tienen tu nombre, precio y foto. Las filas de config tienen tu información.

📸 *Captura que tú debes tomar:*
> Pantalla de la hoja con tus propios datos, mostrando al menos 2 o 3 productos.
> Guárdala como `07_hoja_con_mis_datos.png`.

---

## Paso 3 — Publica la hoja como CSV y copia el enlace

**Acción:**
En la hoja de Google, haz clic en **Archivo → Compartir → Publicar en la web**.

📸 *Captura que tú debes tomar:*
> La ventana de "Publicar en la web" antes de hacer clic en Publicar.
> Guárdala como `08_publicar_en_la_web.png`.

En el menú de la izquierda elige **la pestaña de tu hoja** (si solo tienes una pestaña, ya está seleccionada).

En el menú de la derecha elige **Valores separados por comas (.csv)**.

Haz clic en el botón **Publicar**.

Aparece un aviso que dice "¿Publicar este contenido?". Haz clic en **Aceptar**.

Copia el enlace largo que aparece debajo. Empieza con:
`https://docs.google.com/spreadsheets/d/...`

> **Lo que ves al terminar:**
> Tienes un enlace copiado en el portapapeles.

📸 *Captura que tú debes tomar:*
> La ventana de "Publicar en la web" con el enlace CSV visible.
> Guárdala como `09_enlace_csv_copiado.png`.

---

## Paso 4 — Pega el enlace en `config.js`

**Acción:**
Busca el archivo `config.js` en la carpeta de tu tienda.

Ábrelo con el Bloc de notas (Windows) o TextEdit (Mac).

Verás esta línea:
```
const HOJA_URL = "";
```

Pega tu enlace entre las comillas. Debe quedar así:
```
const HOJA_URL = "https://docs.google.com/spreadsheets/d/TU_ENLACE_AQUI";
```

Guarda el archivo (Ctrl+S en Windows, Cmd+S en Mac).

> **Lo que ves al terminar:**
> El archivo config.js guardado. La línea tiene tu enlace entre comillas.

---

## Paso 5 — Sube tu tienda a Cloudflare Pages

> **¿Por qué Cloudflare Pages?**
> El plan gratuito de Cloudflare Pages permite uso comercial.
> Su Acuerdo de Suscripción (actualizado septiembre 2025, sección 2.2.1)
> solo prohíbe procesar tarjetas de crédito en el plan gratuito.
> Esta tienda no procesa pagos, así que entra perfecto.
> Fuente: [cloudflare.com/terms](https://www.cloudflare.com/terms/)

**Acción:**

**Primero, crea una cuenta gratuita:**
Abre [cloudflare.com](https://www.cloudflare.com) en tu navegador.
Haz clic en **Sign Up** (o **Registrarse**).
Llena tu correo y contraseña.

📸 *Captura que tú debes tomar:*
> Pantalla del registro de Cloudflare (sin contraseñas visibles).
> Guárdala como `10_registro_cloudflare.png`.

**Después, sube los archivos con Direct Upload:**

> ⚠️ El menú de Cloudflare a veces muestra primero **Workers**.
> Busca la opción **Pages** — puede estar en el menú lateral izquierdo
> o en una pestaña junto a "Workers".

1. En el menú lateral, haz clic en **Workers & Pages**.
2. Haz clic en el botón **Create**.
3. Elige la pestaña **Pages** (no Workers).
4. Selecciona **Direct Upload** (carga directa).

📸 *Captura que tú debes tomar:*
> Pantalla de Cloudflare Pages con la opción "Direct Upload" seleccionada.
> Guárdala como `11_cloudflare_pages_subir.png`.

5. Ponle un nombre a tu tienda, por ejemplo `mi-cafe`.
6. Comprime la carpeta de tu tienda en un archivo `.zip`:
   - En Windows: clic derecho sobre la carpeta → **Comprimir en archivo ZIP**
   - En Mac: clic derecho → **Comprimir**
7. Arrastra el archivo `.zip` al recuadro que aparece, o haz clic en él para buscarlo.
8. Haz clic en **Deploy site** (publicar sitio).

> **Lo que ves al terminar:**
> Cloudflare muestra "Success" y una dirección del tipo:
> `https://mi-cafe.pages.dev`
> Esa es la dirección de tu tienda. Compártela con tus clientes.

📸 *Captura que tú debes tomar:*
> Pantalla de confirmación de Cloudflare con la URL de tu tienda.
> Guárdala como `12_tienda_publicada_cloudflare.png`.

---

## Paso 6 — Abre tu tienda y haz una prueba

**Acción:**
Abre la URL que te dio Cloudflare en tu celular.

Agrega un producto al carrito.
Llena tu nombre y colonia.
Toca **Pedir por WhatsApp**.

> **Lo que ves al terminar:**
> Se abre WhatsApp con un mensaje ya escrito que incluye los productos,
> el total y tus datos.

📸 *Captura que tú debes tomar:*
> Tu tienda abierta en el celular, con un producto en el carrito.
> Guárdala como `13_tienda_en_celular.png`.
>
> El mensaje de WhatsApp ya escrito, antes de enviarlo.
> Guárdala como `14_mensaje_en_whatsapp.png`.

---

## Paso 7 — Actualizar precios o agregar productos

No necesitas volver a subir los archivos.

Solo abre tu hoja de Google y cambia el precio o agrega una fila de producto.
La página se actualiza sola cada vez que alguien la abre.

---

## Si algo falla

**La página abre pero muestra "Usando datos de ejemplo"**
→ El enlace de tu hoja no está bien pegado en `config.js`.
→ Verifica que el enlace empiece con `https://docs.google.com/spreadsheets/d/`
→ Verifica que publicaste la hoja como CSV (Paso 3).

**Los productos no aparecen o aparecen los de ejemplo**
→ Revisa que las filas de tu hoja digan exactamente `producto` en la columna A (minúsculas, sin espacios).
→ Revisa que el precio sea solo números, sin $ ni puntos (ejemplo: `180`, no `$180`).

**El botón de WhatsApp no hace nada**
→ Verifica que el número de WhatsApp en tu hoja tenga el código del país (521 para México).
→ Ejemplo correcto: `5219612345678`

**La foto del producto no aparece**
→ Verifica que el enlace de la foto termina en `&export=download` (ver Paso 2).
→ Si la foto es de otra fuente, asegúrate de que el enlace lleve directamente a la imagen.

**Subí el archivo a Cloudflare pero los cambios no aparecen**
→ Espera 2 a 3 minutos y recarga la página.
→ Si sigue igual, vuelve a subir el `.zip` actualizado en Cloudflare Pages.

---

*¿Tienes una duda que no está aquí? Escríbenos: [github.com/Strivark-IA-Content](https://github.com/Strivark-IA-Content)*
