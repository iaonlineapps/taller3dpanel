#!/usr/bin/env bash
# Taller3D Panel · instala todas las impresoras USB enchufadas al servidor (mini PC o Raspberry)
# para que salgan en la app (Tickets → Imprimir → ⚙) y en casa al pulsar «Imprimir».
#  - Brother QL (QL-700, QL-800, QL-810W, QL-820NWB…): rollos DK de etiquetas y tickets.
#  - Impresoras de tickets térmicas (ESC/POS: Xprinter, Epson TM, POS-80, POS-58…).
# La lanza sola update.sh. También se puede usar suelta, por SSH:
#   curl -fsSL https://raw.githubusercontent.com/iaonlineapps/taller3dpanel/main/impresoras.sh | bash
# Se puede repetir sin problema: las que ya están instaladas no se tocan.
# Install every USB printer (Brother QL label printers and ESC/POS receipt printers) in CUPS.
set -uo pipefail
AUTO=""; [ "${1:-}" = "--auto" ] && AUTO=1
WIDTH="${WIDTH:-}"   # ancho del rollo de las térmicas (80 o 58). Vacío: lo adivina por el modelo (80 si no lo dice)
SUDO=""; [ "$(id -u)" -ne 0 ] && SUDO="sudo"

# ----- qué hay enchufado por USB (sin instalar nada todavía) -----
NPRN=0; EDLITE=""; OTHER=""
scan_usb() {
  local i cls dev name
  for i in /sys/bus/usb/devices/*:*; do
    [ -r "$i/bInterfaceClass" ] || continue
    cls=$(cat "$i/bInterfaceClass" 2>/dev/null); dev=$(dirname "$i")
    name="$(cat "$dev/manufacturer" 2>/dev/null) $(cat "$dev/product" 2>/dev/null)"
    if [ "$cls" = "07" ]; then NPRN=$((NPRN + 1))
    elif [ "$(cat "$dev/idVendor" 2>/dev/null)" = "04f9" ] && [ "$cls" = "08" ]; then EDLITE="$EDLITE ${name# }"
    fi
  done
}

need_pkgs() {
  local p miss=""
  for p in cups cups-client cups-filters printer-driver-ptouch ghostscript python3 python3-pil avahi-daemon; do
    dpkg -s "$p" >/dev/null 2>&1 || miss="$miss $p"
  done
  if [ -n "$miss" ]; then
    echo "Instalando lo necesario para imprimir (tarda un par de minutos):$miss"
    $SUDO apt-get update -qq
    $SUDO env DEBIAN_FRONTEND=noninteractive apt-get install -y -qq $miss >/dev/null
  fi
  $SUDO systemctl enable --now cups avahi-daemon >/dev/null 2>&1 || true
  [ "$(id -u)" -ne 0 ] && $SUDO usermod -aG lpadmin "$USER" >/dev/null 2>&1 || true
  # compartir en casa y dejar que la app (en Docker) llegue a CUPS
  $SUDO cupsctl --share-printers --remote-any >/dev/null 2>&1 || true
}

# ----- driver propio para las térmicas ESC/POS: filtro + PPD de 80 y 58 mm -----
install_escpos() {
  local F=/usr/lib/cups/filter/taller3d-escpos D=/usr/share/ppd/taller3d w dots
  $SUDO mkdir -p "$D"
  $SUDO tee "$F" >/dev/null <<'PYEOF'
#!/usr/bin/python3
# Taller3D Panel · filtro de CUPS para impresoras de tickets térmicas (ESC/POS) por USB.
# Recibe un PDF (o PostScript), lo dibuja con Ghostscript, lo ajusta al ancho del cabezal
# (576 puntos en 80 mm, 384 en 58 mm), quita el blanco del final, lo manda como imagen
# (GS v 0) y corta el papel. Sirve para casi todas: Xprinter, Epson TM, Rongta, POS-80/58…
# CUPS filter: PDF/PS -> ESC/POS raster for USB thermal receipt printers.
import os, sys, subprocess, tempfile, glob

def log(m): sys.stderr.write('INFO: ' + m + '\n')

def ppd_value(key, default):
    p = os.environ.get('PPD', '')
    try:
        for l in open(p, encoding='latin-1'):
            if l.startswith('*' + key + ':'):
                return l.split(':', 1)[1].strip().strip('"')
    except Exception:
        pass
    return default

def main():
    a = sys.argv
    if len(a) < 6:
        sys.stderr.write('Uso: taller3d-escpos job user title copies options [file]\n'); return 1
    try: copies = max(1, min(9, int(a[4])))
    except Exception: copies = 1
    dots = int(ppd_value('Taller3DDots', '576'))
    cut = ppd_value('Taller3DCut', 'True') != 'False'
    from PIL import Image
    tmp = tempfile.mkdtemp(prefix='t3dpos')
    src = a[6] if len(a) > 6 and a[6] else os.path.join(tmp, 'in')
    if src.endswith('/in'):
        with open(src, 'wb') as f: f.write(sys.stdin.buffer.read())
    # 300 ppp en gris: luego se reduce al ancho exacto del cabezal
    subprocess.run(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-dSAFER', '-sDEVICE=pnggray', '-r300',
                    '-dTextAlphaBits=4', '-dGraphicsAlphaBits=4', '-sOutputFile=' + os.path.join(tmp, 'p%03d.png'), src],
                   check=True, stdout=subprocess.DEVNULL)
    pages = sorted(glob.glob(os.path.join(tmp, 'p*.png')))
    out = sys.stdout.buffer
    data = bytearray(b'\x1b@')  # ESC @: reinicia la impresora
    for _ in range(copies):
        for pg in pages:
            im = Image.open(pg).convert('L')
            h = max(1, round(im.height * dots / im.width))
            im = im.resize((dots, h), Image.LANCZOS).point(lambda v: 0 if v < 150 else 255).convert('1', dither=Image.Dither.NONE)
            # quitar el blanco de arriba y de abajo (deja 2 mm)
            inv = Image.eval(im.convert('L'), lambda v: 255 - v)
            box = inv.getbbox()
            if not box: continue
            top, bot = max(0, box[1] - 16), min(im.height, box[3] + 16)
            im = im.crop((0, top, dots, bot))
            raw = im.tobytes()  # 1 bit por punto, 1 = blanco en PIL
            wb = dots // 8
            raw = bytes(b ^ 0xFF for b in raw)  # ESC/POS: 1 = negro
            # trozos de 128 líneas para no llenar el búfer de las impresoras pequeñas
            for y in range(0, im.height, 128):
                n = min(128, im.height - y)
                data += b'\x1dv0\x00' + bytes([wb & 255, wb >> 8, n & 255, n >> 8]) + raw[y * wb:(y + n) * wb]
            data += b'\x1bd\x04'  # avanza 4 líneas
            if cut: data += b'\x1dVB\x00'  # corta el papel (si tiene cuchilla)
    out.write(data); out.flush()
    log('Ticket enviado (%d puntos de ancho)' % dots)
    for f in glob.glob(os.path.join(tmp, '*')):
        try: os.remove(f)
        except Exception: pass
    try: os.rmdir(tmp)
    except Exception: pass
    return 0

if __name__ == '__main__':
    try: sys.exit(main())
    except Exception as e:
        sys.stderr.write('ERROR: taller3d-escpos: %s\n' % e); sys.exit(1)
PYEOF
  $SUDO chmod 755 "$F"; $SUDO chown root:root "$F" 2>/dev/null || true
  for w in 80 58; do
    dots=576; [ "$w" = 58 ] && dots=384
    $SUDO tee "$D/taller3d-tickets-$w.ppd" >/dev/null <<PPD
*PPD-Adobe: "4.3"
*FormatVersion: "4.3"
*FileVersion: "1.0"
*LanguageVersion: English
*LanguageEncoding: ISOLatin1
*PCFileName: "T3DPOS$w.PPD"
*Manufacturer: "Taller3D"
*Product: "(Tickets $w mm)"
*ModelName: "Taller3D Tickets $w mm ESC/POS"
*ShortNickName: "Tickets $w mm ESC/POS"
*NickName: "Taller3D Tickets $w mm (ESC/POS thermal receipt)"
*PSVersion: "(3010.000) 0"
*LanguageLevel: "3"
*ColorDevice: False
*DefaultColorSpace: Gray
*FileSystem: False
*Throughput: "1"
*LandscapeOrientation: Plus90
*TTRasterizer: Type42
*cupsVersion: 2.2
*cupsModelNumber: 0
*cupsManualCopies: True
*cupsFilter: "application/pdf 0 taller3d-escpos"
*cupsFilter: "application/vnd.cups-pdf 0 taller3d-escpos"
*cupsFilter: "application/postscript 0 taller3d-escpos"
*Taller3DDots: "$dots"
*Taller3DCut: "True"
*HWMargins: 0 0 0 0
*VariablePaperSize: True
*MaxMediaWidth: "300"
*MaxMediaHeight: "14400"
*CustomPageSize True: "pop pop pop <</PageSize[5 -2 roll]/ImagingBBox null>>setpagedevice"
*ParamCustomPageSize Width: 1 points 36 300
*ParamCustomPageSize Height: 2 points 36 14400
*ParamCustomPageSize WidthOffset: 3 points 0 0
*ParamCustomPageSize HeightOffset: 4 points 0 0
*ParamCustomPageSize Orientation: 5 int 0 0
*OpenUI *PageSize/Media Size: PickOne
*OrderDependency: 10 AnySetup *PageSize
*DefaultPageSize: ${w}x297mm
*PageSize ${w}x297mm/Rollo $w mm: "<</PageSize[$((w * 72 * 10 / 254)) 842]/ImagingBBox null>>setpagedevice"
*CloseUI: *PageSize
*OpenUI *PageRegion: PickOne
*OrderDependency: 10 AnySetup *PageRegion
*DefaultPageRegion: ${w}x297mm
*PageRegion ${w}x297mm/Rollo $w mm: "<</PageSize[$((w * 72 * 10 / 254)) 842]/ImagingBBox null>>setpagedevice"
*CloseUI: *PageRegion
*DefaultImageableArea: ${w}x297mm
*ImageableArea ${w}x297mm/Rollo $w mm: "0 0 $((w * 72 * 10 / 254)) 842"
*DefaultPaperDimension: ${w}x297mm
*PaperDimension ${w}x297mm/Rollo $w mm: "$((w * 72 * 10 / 254)) 842"
*DefaultFont: Courier
*Font Courier: Standard "(002.004S)" Standard ROM
PPD
  done
}

# Nombre libre para una cola: Base, Base-2, Base-3…
free_name() { local b="$1" n=1 q="$1"; while $SUDO lpstat -p "$q" >/dev/null 2>&1; do n=$((n + 1)); q="$b-$n"; done; echo "$q"; }

main() {
  scan_usb
  if [ -n "$EDLITE" ]; then
    echo
    echo "La Brother está en modo «Editor Lite» y así el servidor la ve como un pendrive, no como impresora:$EDLITE"
    echo " -> Mantén pulsado el botón «Editor Lite» de la impresora hasta que se apague su luz verde."
    echo "    Luego vuelve a pegar la misma línea."
  fi
  if [ "$NPRN" -eq 0 ]; then
    [ -z "$AUTO" ] && [ -z "$EDLITE" ] && echo "No veo ninguna impresora enchufada por USB. Comprueba el cable y que esté encendida, y vuelve a pegar la línea."
    [ -n "$AUTO" ] && [ -z "$EDLITE" ] && echo "No hay impresoras nuevas enchufadas por USB."
    return 0
  fi
  echo "Impresoras USB enchufadas: $NPRN"
  need_pkgs
  install_escpos
  sleep 2

  local URIS="" uri have added=0 q model ppd w desc
  for _ in 1 2 3 4 5; do
    URIS=$($SUDO lpinfo --include-schemes usb -v 2>/dev/null | awk '$1=="direct"{print $2}' | grep '^usb://' || true)
    [ -n "$URIS" ] && break; sleep 3
  done
  if [ -z "$URIS" ]; then
    echo "El servidor ve la impresora pero CUPS todavía no. Apágala y enciéndela, espera 10 segundos y vuelve a pegar la línea."
    return 0
  fi
  have=$($SUDO lpstat -v 2>/dev/null || true)

  while read -r uri; do
    [ -z "$uri" ] && continue
    if printf '%s\n' "$have" | grep -qF "$uri"; then
      q=$(printf '%s\n' "$have" | grep -F "$uri" | head -1 | sed -E 's/^[^ ]+ [^ ]+ ([^:]+):.*/\1/')
      echo " - Ya instalada: «$q»"; continue
    fi
    model=$(echo "$uri" | sed -e 's#^usb://##' -e 's#?.*##' -e 's#%20# #g' -e 's#/# #')
    if echo "$uri" | grep -qi '^usb://Brother/QL-'; then
      # ---- Brother QL ----
      local m; m=$(echo "$uri" | sed -e 's#usb://Brother/##' -e 's#?.*##' -e 's#%20# #g')
      ppd=$($SUDO lpinfo -m 2>/dev/null | awk '{print $1}' | grep -i "Brother-${m// /-}-ptouch-ql.ppd" | head -1 || true)
      [ -z "$ppd" ] && ppd=$($SUDO lpinfo -m 2>/dev/null | awk '{print $1}' | grep -i "Brother-QL-700-ptouch-ql.ppd" | head -1 || true)
      if [ -z "$ppd" ]; then echo " - No encuentro el driver para la Brother $m. Avisa a Claude con este mensaje."; continue; fi
      q=$(free_name "Brother-${m// /-}")
      $SUDO lpadmin -p "$q" -E -v "$uri" -m "$ppd" -D "Brother $m (rollo 62 mm)" -L "Taller" \
        -o printer-is-shared=true -o printer-error-policy=abort-job -o PageSize=62x29mm -o media=62x29mm || { echo " - No he podido instalar la Brother $m"; continue; }
      $SUDO cupsenable "$q"; $SUDO cupsaccept "$q"
      echo " - Instalada: «$q» (Brother $m)"
      printf 'Taller3D Panel\n%s OK\n' "$q" | $SUDO lp -d "$q" -o PageSize=62x29mm -o cpi=14 -o lpi=8 -o page-left=10 -o page-top=8 >/dev/null 2>&1 || true
    else
      # ---- térmica de tickets (ESC/POS) ----
      w="$WIDTH"; [ -z "$w" ] && { echo "$uri" | grep -q '58' && w=58 || w=80; }
      ppd="/usr/share/ppd/taller3d/taller3d-tickets-$w.ppd"
      q=$(free_name "Tickets")
      $SUDO lpadmin -p "$q" -E -v "$uri" -P "$ppd" -D "Tickets $model ($w mm)" -L "Taller" \
        -o printer-is-shared=true -o printer-error-policy=abort-job || { echo " - No he podido instalar $model"; continue; }
      $SUDO cupsenable "$q"; $SUDO cupsaccept "$q"
      echo " - Instalada: «$q» ($model, rollo de $w mm)"
      printf 'Taller3D Panel\n%s OK\n\n' "$q" | $SUDO lp -d "$q" >/dev/null 2>&1 || true
    fi
    added=$((added + 1))
  done <<< "$URIS"

  echo
  if [ "$added" -gt 0 ]; then
    echo "Listo: $added impresora(s) nueva(s). Ha salido una prueba en cada una."
    echo "En Taller3D Panel: abre un ticket → ⚙ al lado de «Imprimir» → elige la impresora."
  fi
}
main "$@" </dev/null
