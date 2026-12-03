# Manual: cómo poner en marcha tu tienda de café

Sigue estos pasos en orden. Cada uno tiene una acción y una descripción de lo que verás al terminar.

---

## Antes de empezar

Necesitas:
- Una cuenta de Google (Gmail)
- Una cuenta en Cloudflare (gratuita, la creas en el Paso 6)
- Tu teléfono con WhatsApp

No necesitas saber programar.

---

## Paso 1 — Crea tu hoja con la plantilla

**Acción:**
Descarga la plantilla:

**[plantilla-tienda.csv](https://github.com/Strivark-IA-Content/cafe-directo/releases/latest/download/plantilla-tienda.csv)**

No la abras con Excel ni con Numbers: pueden cambiar los acentos y los números.
Si se abre sola en Excel, ciérrala sin guardar.

Abre **sheets.new** en tu navegador (con tu cuenta de Google). Se crea una hoja vacía.

Ponle nombre arriba a la izquierda, por ejemplo: `Mi tienda de café`.

Ve a **Archivo → Importar → pestaña Subir** y arrastra el archivo `plantilla-tienda.csv`.

En la ventana que aparece elige:
- **Importar ubicación:** Reemplazar hoja de cálculo
- **Tipo de separador:** Detectar automáticamente
- **Convertir el texto en números, fechas y fórmulas:** DESMARCADA

La casilla de conversión va desmarcada para que tu número de WhatsApp y tus precios queden exactamente como los escribes.

Haz clic en **Importar datos**.

> La hoja es tuya y vive en tu cuenta. Nosotros no vemos tus datos.

> **Lo que ves al terminar:**
> Tu hoja con las columnas `tipo | clave | valor | nombre | ...` y filas de ejemplo listas para cambiar.

📸 *Captura que tú debes tomar:*
> La ventana "Importar archivo" con las tres opciones como se indican,
> antes de hacer clic en Importar datos.
> Guárdala como `06_importar_plantilla.png`.

---

## Paso 2 — Llena tus datos

**Acción:**
En la hoja, edita las filas que dicen `config` en la columna **A**.

La columna **B** tiene el nombre exacto del dato (no lo cambies).
La columna **C** es donde pones tu información.

| Columna B (clave) | Qué poner en columna C |
|---|---|
| `nombre_productor` | El nombre de tu negocio o familia |
| `historia` | 3 a 5 líneas sobre ti: de dónde eres, cómo cultivas |
| `whatsapp` | `52` y tus 10 dígitos, con o sin espacios — por ejemplo `52 55 1234 5678` |
| `ubicacion` | Tu ciudad y estado, o referencia aproximada |
| `horario` | Tus días y horas de atención |
| `color_principal` | Código hex de tu marca (ej. `#5D4037`). Si no tienes uno, busca "selector de color" en Google y copia el valor del campo HEX |
| `como_pagar` | Cómo quieres recibir el pago (texto libre) |
| `marca_strivark` | Deja `sí` para mostrar "Plantilla libre de Strivark"; pon `no` para ocultarlo |

Después edita las filas que dicen `producto` en la columna **A**.
Llena cada producto con su nombre, presentación, precio y la URL de la foto.

El precio va **sin signo de pesos ni comas**: escribe `1200`, no `$1,200`.

La columna **`activo`** (última) controla si el producto aparece en la tienda:
- `sí` → visible para tus clientes
- `no` → oculto sin borrarlo (útil cuando se agota o es de temporada)

**Fotos — cómo agregar la tuya:**

Sube tu foto a Google Drive.
Abre la foto → clic derecho → **Compartir** → en la sección *Acceso general* elige
**Cualquier persona que tenga el vínculo** y el rol **Lector** → **Copiar vínculo**.

Pega ese enlace directamente en la columna `foto_url`. La dirección se verá así:
`https://drive.google.com/file/d/ABCDEF123/view?usp=sharing`

No tienes que cambiar nada: la tienda convierte el enlace sola.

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

En el recuadro de la izquierda cambia *Todo el documento* por **la pestaña de tu hoja**
(si solo tienes una pestaña, ya está seleccionada).

En el recuadro de la derecha cambia *Página web* por **Valores separados por comas (.csv)**.

Haz clic en el botón **Publicar**.

Si aparece un aviso de confirmación, acepta.

Copia el enlace largo que aparece debajo. Empieza con:
`https://docs.google.com/spreadsheets/d/...`

> **Qué queda público:** todo lo que hay en esa pestaña, incluso los productos con `activo = no`
> y cualquier nota que hayas escrito. No pongas datos personales ahí.

> **Lo que ves al terminar:**
> Tienes un enlace copiado en el portapapeles.

📸 *Captura que tú debes tomar:*
> La ventana de "Publicar en la web" con el enlace CSV visible.
> Guárdala como `09_enlace_csv_copiado.png`.

---

## Paso 4 — Descarga tu tienda

**Acción:**
Descarga los archivos de la tienda desde este enlace:

**[Descargar cafe-directo-tienda.zip](https://github.com/Strivark-IA-Content/cafe-directo/releases/latest/download/cafe-directo-tienda.zip)**

Descomprime el archivo:
- En **Windows**: clic derecho sobre el `.zip` → **Extraer todo** → **Extraer**.
- En **Mac**: doble clic sobre el `.zip`.

Se crea una carpeta llamada `cafe-directo-tienda` (o similar). Dentro verás:
- `index.html`
- `config.js`
- carpetas `css/`, `js/` y `datos/`

> **Lo que ves al terminar:**
> Una carpeta con los archivos de tu tienda, lista para configurar.

---

## Paso 5 — Abre `config.js` y pega tu enlace

**Acción:**
Abre el archivo `config.js` que está dentro de la carpeta que descomprimiste.

No le des doble clic: en Mac abre el navegador. Haz **clic derecho → Abrir con →
Bloc de notas** (Windows) o **Editor de Texto** (Mac).

Verás esta línea:
```
const HOJA_URL = "";
```

Pega tu enlace entre las dos comillas. No borres las comillas ni el punto y coma.
Asegúrate de que sean comillas rectas `"`, no tipográficas `"` `"` (algunos editores las cambian solas).
Debe quedar así:
```
const HOJA_URL = "https://docs.google.com/spreadsheets/d/TU_ENLACE";
```

Guarda el archivo (Ctrl+S en Windows, Cmd+S en Mac).

> **Lo que ves al terminar:**
> El archivo `config.js` guardado. La línea tiene tu enlace entre comillas.

---

## Paso 6 — Sube tu tienda a Cloudflare

> **¿Por qué Cloudflare?**
> El plan gratuito permite uso comercial.
> Entre otras reglas, sus términos prohíben recopilar datos de tarjetas en sitios del plan gratuito,
> lo que no aplica a esta tienda (los pagos se coordinan por WhatsApp).
> Fuente: [cloudflare.com/terms](https://www.cloudflare.com/terms/)

**Acción:**

**Primero, crea una cuenta gratuita:**
Abre [cloudflare.com](https://www.cloudflare.com) en tu navegador.
Haz clic en **Sign Up** (o **Registrarse**).
Llena tu correo y contraseña.

📸 *Captura que tú debes tomar:*
> Pantalla del registro de Cloudflare (sin contraseñas visibles).
> Guárdala como `10_registro_cloudflare.png`.

**Después, sube tus archivos estáticos:**

1. En el menú lateral, haz clic en **Compute → Workers & Pages**.
2. Haz clic en el botón **Create application**.
3. En la sección *Make something new*, elige **Upload your static files**.

📸 *Captura que tú debes tomar:*
> Pantalla con "Upload your static files" seleccionado.
> Guárdala como `11_cloudflare_upload_static_files.png`.

4. Arrastra la carpeta `cafe-directo-tienda` al recuadro
   *Drag in or click to upload a file or folder*.
   También puedes subir el `.zip`; Cloudflare lo descomprime solo.
5. Revisa que aparezcan `config.js`, `index.html`, `css/`, `datos/` y `js/`.
6. En el campo **Worker name** escribe el nombre de tu tienda
   (solo minúsculas, números y guiones, por ejemplo `mi-cafe`).

📸 *Captura que tú debes tomar:*
> Pantalla con los archivos subidos y el Worker name escrito, antes de Deploy.
> Guárdala como `11b_cloudflare_archivos_y_deploy.png`.

7. Haz clic en **Deploy**.

> **Lo que ves al terminar:**
> Cloudflare muestra la URL de tu tienda, del tipo:
> `https://mi-cafe.TU-SUBDOMINIO.workers.dev`
> El botón **Visit** abre la tienda. Comparte esa dirección con tus clientes.

📸 *Captura que tú debes tomar:*
> Pantalla de confirmación de Cloudflare con la URL de tu tienda (subdominio difuminado).
> Guárdala como `12_tienda_publicada_cloudflare.png`.

**Para actualizar tu tienda en el futuro:**
Ve a **Workers & Pages → tu tienda → New deployment** y sube los archivos otra vez.

---

## Paso 7 — Abre tu tienda y haz una prueba

**Acción:**
Abre la URL que te dio Cloudflare en tu celular.

Agrega un producto al carrito.
Llena tu nombre y colonia.
Toca **Pedir por WhatsApp**.

> **Lo que ves al terminar:**
> Se abre WhatsApp con el chat directo a tu número y un mensaje ya escrito.
> Si en cambio te pide elegir a quién mandar el mensaje, la tienda no está leyendo tu hoja —
> revisa que el enlace en `config.js` esté bien pegado (Paso 5).

📸 *Captura que tú debes tomar:*
> Tu tienda abierta en el celular, con un producto en el carrito.
> Guárdala como `13_tienda_en_celular.png`.

![Ejemplo de mensaje generado](../manual/capturas/05_mensaje_whatsapp.png)
*Así se ve el mensaje en WhatsApp antes de enviarlo.*

---

## Paso 8 — Actualizar precios o agregar productos

No necesitas volver a subir los archivos.

Solo abre tu hoja de Google y cambia el precio o agrega una fila de producto.
La página se actualiza sola cada vez que alguien la abre.

---

## Si algo falla

**Se creó otra hoja en vez de llenar la mía**
→ Al importar, Google propone "Crear nueva hoja de cálculo" si detecta que ya hay datos.
→ En **Importar ubicación** elige **Reemplazar hoja de cálculo**.

**Los acentos salen raros (Ã©, Ã±) en tu hoja**
→ Abriste el archivo con Excel o Numbers antes de importarlo, lo que cambió la codificación.
→ Descarga la plantilla otra vez e impórtala directo en Google Sheets sin abrirla antes.

**El botón de WhatsApp dice que falta el número**
→ Todavía tienes las X en la fila `whatsapp` de tu hoja.
→ Reemplaza `52XXXXXXXXXX` por `52` y exactamente 10 dígitos, sin X.

**Sale la franja amarilla "Demo con datos de ejemplo" aunque ya pusiste tus datos**
→ El enlace de tu hoja no está bien pegado en `config.js`, o la hoja no se pudo cargar.
→ Verifica que el enlace empiece con `https://docs.google.com/spreadsheets/d/`
→ Verifica que publicaste la hoja como CSV (Paso 3).

**Los productos no aparecen o hay filas que no salen**
→ Verifica que las filas de producto digan exactamente `producto` en la columna A (minúsculas, sin espacios).
→ Verifica que el precio sea solo números, sin $ ni puntos (ejemplo: `180`, no `$180`).

**El botón de WhatsApp no hace nada**
→ Verifica que el número en tu hoja tenga el código del país.
→ Formato correcto para México: `52` seguido de 10 dígitos (ej. `52 55 1234 5678`).

**La foto del producto no aparece**
→ Verifica que el enlace de la foto sea de Google Drive y esté configurado como "Cualquier persona con el enlace puede ver".
→ Pega el enlace tal cual, sin modificarlo.

**Subí el archivo a Cloudflare pero los cambios no aparecen**
→ Espera 2 a 3 minutos y recarga la página.
→ Si sigue igual, ve a **Workers & Pages → tu tienda → New deployment** y sube los archivos otra vez.

---

*¿Una duda o un error? Abre un reporte en [github.com/Strivark-IA-Content/cafe-directo/issues](https://github.com/Strivark-IA-Content/cafe-directo/issues) — GitHub te pide crear una cuenta gratuita si aún no tienes una.*
