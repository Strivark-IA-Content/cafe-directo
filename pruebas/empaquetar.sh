#!/usr/bin/env bash
# Empaqueta los archivos de la tienda para el productor.
# El zip tiene index.html en la raíz (sin carpeta contenedora).
# Uso: bash pruebas/empaquetar.sh

set -e

cd "$(dirname "$0")/.."

NOMBRE="cafe-directo-tienda"
ZIP="${NOMBRE}.zip"

echo "📦 Empaquetando tienda..."

rm -f "$ZIP"

zip -r "$ZIP" \
  index.html \
  config.js \
  css/ \
  js/ \
  datos/ \
  -x "*.DS_Store"

echo "✅ Listo: $ZIP"
echo ""
echo "Contenido:"
unzip -l "$ZIP" | grep -v "^Archive" | head -20
