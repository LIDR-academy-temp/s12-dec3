#!/usr/bin/env bash
# PostToolUse (Write|Edit): avisa (exit 2) cuando un archivo de frontend/src/ trae
# un color a pelo:
#   - hexadecimal literal (#rgb, #rgba, #rrggbb, #rrggbbaa)
#   - clase de paleta cruda de Tailwind (bg-blue-600, text-red-500 y parientes)
# frontend/src/index.css queda exceptuado: es donde el valor literal sí se escribe.
#
# AVISA, NO BLOQUEA: al ser PostToolUse el archivo ya está escrito. Hay casos
# legítimos; lo que se busca es que la desviación se vea.
#
# Lo que NO ve: lo escrito por Bash (sed, heredoc, la CLI de shadcn), rgb()/hsl()/
# oklch() literales ni black/white. Puede avisar de más con textos con forma de
# hexadecimal (un ancla `#add`, una referencia `#123`).
set -uo pipefail

file=$(jq -r '.tool_response.filePath // .tool_input.file_path // empty')
[ -n "$file" ] || exit 0

case "$file" in
  "$CLAUDE_PROJECT_DIR"/frontend/src/index.css) exit 0 ;;
  "$CLAUDE_PROJECT_DIR"/frontend/src/*) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0

familias='slate|gray|zinc|neutral|stone|taupe|mauve|mist|olive|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'

# Se trocea en palabras enteras y luego se filtra, para no casar trozos de otra.
hex=$(grep -InoE '#[[:alnum:]_-]+' "$file" |
  grep -E ':#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$')
paleta=$(grep -InoE '[[:alnum:]_-]+' "$file" |
  grep -E ":-*([a-z]+-)+($familias)-[0-9]{2,3}$")

[ -n "$hex$paleta" ] || exit 0

{
  echo "AVISO de color-con-nombre.sh: color escrito a pelo en $file"
  echo "Encontrado (línea:valor):"
  printf '%s\n%s\n' "$hex" "$paleta" | sed '/^$/d; s/^/  /'
  echo "El valor con nombre está en frontend/src/index.css: usa el token (bg-primary, text-muted-foreground…) o declara allí uno nuevo."
  echo "No es un bloqueo: si este literal es legítimo, déjalo y dilo."
} >&2
exit 2
