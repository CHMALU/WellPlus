#!/usr/bin/env bash
# Wdrożenie statycznej strony (out/) na serwer chmal (DirectAdmin, Apache), z wydaniami, kopią i powrotem.
#
#   scripts/wdrozenie.sh [opcje] wdroz            wgranie out/ jako nowe wydanie i przełączenie public_html
#   scripts/wdrozenie.sh [opcje] wycofaj [ID]     powrót na poprzednie wydanie (albo ID; „stara” = strona z 2023)
#   scripts/wdrozenie.sh [opcje] status           aktywne wydanie, lista wydań i kopii, wolne miejsce
#
# Opcje:
#   --dry-run       nic nie zmienia: tylko odczyt na serwerze i lista zmian, które zrobiłby rsync
#   --cel KATALOG   zamiast serwera katalog lokalny udający $HOME konta admin (test skryptu)
#   --bez-builda    nie buduje, bierze istniejące out/ (domyślnie: npm run build)
#
# Układ na serwerze ($HOME = /home/admin):
#   ~/wdrozenia/<domena>/wydania/<ID>/   wgrane wydania (zostają 3 ostatnie)
#   ~/wdrozenia/<domena>/kopie/stara/    kopia public_html sprzed pierwszego wdrożenia (zostaje na zawsze)
#   ~/wdrozenia/<domena>/AKTYWNE, historia.log
#   ~/domains/<domena>/public_html/      to, co serwuje Apache (rsync --delete z wydania)
# public_html zostaje katalogiem (DirectAdmin), więc przełączenie to rsync na serwerze: trwa sekundy.
set -euo pipefail

DOMENA="well-plus.pl"
SSH_HOST="chmal"
SERWER_HOME="/home/admin"
ZOSTAW_WYDAN=3
# Tych ścieżek w public_html wdrożenie nie rusza (DirectAdmin, certyfikaty).
WYJATKI=(--exclude=/.well-known/ --exclude=/cgi-bin/ --exclude=/.user.ini)

DRY=0
CEL=""
BUILD=1
POLECENIE=""
ARG=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY=1 ;;
    --cel) CEL="$(realpath -m "$2")"; shift ;;
    --bez-builda) BUILD=0 ;;
    wdroz|wycofaj|status) POLECENIE="$1"; [[ "${2:-}" != "" && "${2:0:2}" != "--" ]] && { ARG="$2"; shift; } ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "Nieznana opcja: $1" >&2; exit 2 ;;
  esac
  shift
done
[[ -z "$POLECENIE" ]] && { sed -n '2,20p' "$0"; exit 2; }

cd "$(dirname "$0")/.."

if [[ -n "$CEL" ]]; then
  H="$CEL"
  zdalnie() { bash -s -- "$@"; }
  RS_CEL() { echo "$1"; }
  mkdir -p "$H/domains/$DOMENA/public_html"
else
  H="$SERWER_HOME"
  zdalnie() { ssh -o BatchMode=yes "$SSH_HOST" bash -s -- "$@"; }
  RS_CEL() { echo "$SSH_HOST:$1"; }
fi
BAZA="$H/wdrozenia/$DOMENA"
DOCROOT="$H/domains/$DOMENA/public_html"

# Wspólne funkcje wykonywane po stronie serwera (przekazywane na początku każdego skryptu zdalnego).
read -r -d '' WSPOLNE <<'EOS' || true
set -euo pipefail
BAZA="$1"; DOCROOT="$2"; shift 2
aktywne() { cat "$BAZA/AKTYWNE" 2>/dev/null || echo "brak (strona sprzed wdrożeń)"; }
wydania() { ls -1 "$BAZA/wydania" 2>/dev/null | sort || true; }
EOS

status() {
  zdalnie "$BAZA" "$DOCROOT" <<EOS
$WSPOLNE
echo "Domena: $DOMENA"
echo "Aktywne wydanie: \$(aktywne)"
echo "Wydania:"; wydania | sed 's/^/  /'
echo "Kopie:"; ls -1 "\$BAZA/kopie" 2>/dev/null | sed 's/^/  /' || true
echo "public_html: \$(find "\$DOCROOT" -type f | wc -l) plików, \$(du -sh "\$DOCROOT" | cut -f1)"
df -h "\$DOCROOT" | tail -1 | awk '{print "Wolne miejsce: "\$4" z "\$2}'
[[ -f "\$BAZA/historia.log" ]] && { echo "Ostatnie operacje:"; tail -5 "\$BAZA/historia.log" | sed 's/^/  /'; } || true
EOS
}

sprawdz_strone() {
  # Po przełączeniu: strona główna i jedna podstrona muszą zwrócić 200 (tylko dla serwera).
  [[ -n "$CEL" ]] && { [[ -f "$DOCROOT/index.html" ]] && return 0 || return 1; }
  local kod
  for u in "https://$DOMENA/" "https://$DOMENA/opony-ciezarowe"; do
    kod=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$u" || echo 000)
    echo "  $u -> $kod"
    [[ "$kod" == "200" ]] || return 1
  done
}

przelacz() {
  # $1 = ID wydania albo „stara”; przełącza public_html i zapisuje historię
  local id="$1" zrodlo
  [[ "$id" == "stara" ]] && zrodlo="$BAZA/kopie/stara" || zrodlo="$BAZA/wydania/$id"
  zdalnie "$BAZA" "$DOCROOT" "$id" "$zrodlo" "${WYJATKI[@]}" <<EOS
$WSPOLNE
id="\$1"; zrodlo="\$2"; shift 2
[[ -d "\$zrodlo" ]] || { echo "Brak \$zrodlo" >&2; exit 1; }
rsync -a --delete "\$@" "\$zrodlo/" "\$DOCROOT/"
echo "\$id" > "\$BAZA/AKTYWNE"
echo "\$(date '+%F %T') aktywne=\$id" >> "\$BAZA/historia.log"
EOS
}

wdroz() {
  if [[ $BUILD -eq 1 && $DRY -eq 0 ]]; then
    systemd-run --user --scope --slice=ciezkie.slice -q npm run build 2>/dev/null || npm run build
  fi
  [[ -f out/index.html && -f out/.htaccess ]] || { echo "Brak out/ (npm run build)." >&2; exit 1; }
  local sha id
  sha=$(git rev-parse --short HEAD)
  if [[ -n "$(git status --porcelain)" ]]; then
    [[ $DRY -eq 1 || -n "$CEL" ]] || { echo "Niezacommitowane zmiany: wdrażamy tylko czysty commit." >&2; exit 1; }
    sha="$sha-zmiany"
  fi
  id="$(date +%Y%m%d-%H%M%S)-$sha"

  if [[ $DRY -eq 1 ]]; then
    echo "== DRY RUN ($DOMENA): nic nie zostanie zmienione"
    status || true
    echo "== Zmiany w public_html, które zrobiłoby wdrożenie (rsync -n):"
    rsync -ani --delete "${WYJATKI[@]}" out/ "$(RS_CEL "$DOCROOT/")" | grep -v '^\.d' | head -200 || true
    echo "== Wydanie byłoby: $id"
    return 0
  fi

  echo "== 1/4 Kopia obecnej strony (tylko przy pierwszym wdrożeniu)"
  zdalnie "$BAZA" "$DOCROOT" <<EOS
$WSPOLNE
mkdir -p "\$BAZA/wydania" "\$BAZA/kopie"
if [[ ! -d "\$BAZA/kopie/stara" ]]; then
  cp -a "\$DOCROOT" "\$BAZA/kopie/stara"
  echo "  zapisana kopia: \$BAZA/kopie/stara (\$(du -sh "\$BAZA/kopie/stara" | cut -f1))"
else
  echo "  kopia już jest"
fi
EOS

  echo "== 2/4 Wysyłanie wydania $id"
  local poprzednie
  poprzednie=$(zdalnie "$BAZA" "$DOCROOT" <<EOS
$WSPOLNE
wydania | tail -1
EOS
)
  local link=()
  [[ -n "$poprzednie" ]] && link=(--link-dest="$BAZA/wydania/$poprzednie")
  rsync -a --delete "${link[@]}" out/ "$(RS_CEL "$BAZA/wydania/$id/")"

  echo "== 3/4 Przełączenie public_html"
  local bylo
  bylo=$(zdalnie "$BAZA" "$DOCROOT" <<EOS
$WSPOLNE
cat "\$BAZA/AKTYWNE" 2>/dev/null || echo stara
EOS
)
  przelacz "$id"

  echo "== 4/4 Sprawdzenie"
  if ! sprawdz_strone; then
    echo "!! Strona nie odpowiada poprawnie: powrót na $bylo" >&2
    przelacz "$bylo"
    exit 1
  fi
  zdalnie "$BAZA" "$DOCROOT" "$ZOSTAW_WYDAN" <<EOS
$WSPOLNE
zostaw="\$1"
wydania | head -n -"\$zostaw" | while read -r w; do rm -rf "\$BAZA/wydania/\$w"; echo "  usunięte stare wydanie \$w"; done
EOS
  echo "Gotowe: $DOMENA działa na wydaniu $id (poprzednie: $bylo). Powrót: scripts/wdrozenie.sh wycofaj"
}

wycofaj() {
  local cel="$ARG"
  if [[ -z "$cel" ]]; then
    cel=$(zdalnie "$BAZA" "$DOCROOT" <<EOS
$WSPOLNE
a=\$(cat "\$BAZA/AKTYWNE" 2>/dev/null || true)
# Wydanie bezpośrednio przed aktywnym (lista jest rosnąco po ID = dacie); przed najstarszym jest „stara”.
prev=\$(wydania | awk -v a="\$a" '\$0 == a { exit } { p = \$0 } END { print p }')
echo "\${prev:-stara}"
EOS
)
  fi
  if [[ $DRY -eq 1 ]]; then
    echo "== DRY RUN: powrót na $cel (nic nie zmieniam)"
    local zr="$BAZA/wydania/$cel"; [[ "$cel" == "stara" ]] && zr="$BAZA/kopie/stara"
    zdalnie "$BAZA" "$DOCROOT" "$zr" "${WYJATKI[@]}" <<EOS
$WSPOLNE
zr="\$1"; shift
[[ -d "\$zr" ]] || { echo "Brak \$zr" >&2; exit 1; }
rsync -ani --delete "\$@" "\$zr/" "\$DOCROOT/" | grep -v '^\.d' | head -100 || true
EOS
    return 0
  fi
  echo "== Powrót na: $cel"
  przelacz "$cel"
  sprawdz_strone || echo "!! Sprawdzenie po powrocie nie przeszło, zobacz stronę ręcznie." >&2
  echo "Gotowe: aktywne = $cel"
}

case "$POLECENIE" in
  status) status ;;
  wdroz) wdroz ;;
  wycofaj) wycofaj ;;
esac
