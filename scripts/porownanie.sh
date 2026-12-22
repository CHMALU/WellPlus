#!/usr/bin/env bash
# Podgląd czterech wersji obok siebie (Apache 2.4 w Dockerze, z .htaccess):
#   stara (gałąź legacy), v1 (2026-12-11), v2 (2026-12-12), v3 (bieżące out/).
#   bash scripts/porownanie.sh          # start (stara, v1 i v2 budowane/pobierane do ~/Websites/_wersje, gdy brak)
#   bash scripts/porownanie.sh --stop   # zatrzymanie
# Porty: WellPlus 8101 stara, 8102 v1, 8103 v2, 8104 v3; MAXX 8111, 8112, 8113, 8114.
set -euo pipefail
cd "$(dirname "$0")/.."
REPO=$(basename "$PWD")
case $REPO in wellplus) P=810 ;; maxx) P=811 ;; *) echo "nieznane repo $REPO" >&2; exit 1 ;; esac
W=$HOME/Websites/_wersje
if [[ ${1:-} == --stop ]]; then for v in stara v1 v2 v3; do docker rm -f "$REPO-$v" >/dev/null 2>&1 || true; done; echo zatrzymane; exit 0; fi

mkdir -p "$W"
[[ -d $W/$REPO-stara ]] || git worktree add "$W/$REPO-stara" legacy
# v1 i v2 = zapisane commity zbudowane w osobnym worktree (node_modules z głównego katalogu)
for para in v1:5b00215 v2:3299957; do
  v=${para%%:*}
  [[ -f $W/$REPO-$v/index.html ]] && continue
  [[ -d $W/$REPO-$v-src ]] || git worktree add --detach "$W/$REPO-$v-src" "${para#*:}"
  ln -sfn "$PWD/node_modules" "$W/$REPO-$v-src/node_modules"
  (cd "$W/$REPO-$v-src" && systemd-run --user --scope --slice=ciezkie.slice -q npm run build)
  cp -a "$W/$REPO-$v-src/out" "$W/$REPO-$v"
done
[[ -f out/index.html ]] || { echo "brak out/: najpierw npm run build" >&2; exit 1; }

KONF=$(mktemp -d)
docker run --rm httpd:2.4 cat /usr/local/apache2/conf/httpd.conf > "$KONF/httpd.conf"
sed -i -e 's/^#\(LoadModule rewrite_module\)/\1/' -e 's/^#\(LoadModule headers_module\)/\1/' \
  -e 's/^#\(LoadModule deflate_module\)/\1/' -e 's/^#\(LoadModule include_module\)/\1/' \
  -e 's/AllowOverride None/AllowOverride All/g' "$KONF/httpd.conf"
uruchom() { # nazwa, katalog, port
  docker rm -f "$REPO-$1" >/dev/null 2>&1 || true
  docker run -d --name "$REPO-$1" -p "127.0.0.1:$3:80" -v "$2:/usr/local/apache2/htdocs:ro" \
    -v "$KONF/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro" httpd:2.4 >/dev/null
  for _ in $(seq 30); do curl -s -o /dev/null "http://localhost:$3/" && break; sleep 0.2; done
  echo "$1: http://localhost:$3 ($(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$3/"))"
}
uruchom stara "$W/$REPO-stara" "${P}1"
uruchom v1 "$W/$REPO-v1" "${P}2"
uruchom v2 "$W/$REPO-v2" "${P}3"
uruchom v3 "$PWD/out" "${P}4"
echo "Porównanie zrzutów: docs/porownanie/index.html"
