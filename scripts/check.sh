#!/usr/bin/env bash
# Comprobaciones rápidas de la web. No incluye el build ni las pruebas de navegador.
# Corre todo en paralelo, muestra el final del log de cada fallo y sale con error si algo falla.
cd "$(dirname "$0")/.." || exit 1
log=$(mktemp -d); trap 'rm -rf "$log"' EXIT
names=(); pids=()
run() { local name=$1; shift; "$@" >"$log/$name" 2>&1 & names+=("$name"); pids+=("$!"); }

run lint npm run --silent lint
run pruebas npm test --silent
run tipos npx --no-install tsc --noEmit

failed=0
for i in "${!pids[@]}"; do
  if wait "${pids[$i]}"; then
    echo "OK    ${names[$i]}: $(grep -v '^[[:space:]]*$' "$log/${names[$i]}" | tail -n 1)"
  else
    echo "FALLA ${names[$i]}"; tail -n 40 "$log/${names[$i]}"; failed=1
  fi
done
exit "$failed"
