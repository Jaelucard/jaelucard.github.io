set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
fonttools varLib.instancer public/assets/fonts/archivo.woff2 wght=900 wdth=125 --output "$work/display.woff2"
fonttools subset "$work/display.woff2" --unicodes=U+0020-005A,U+00B7,U+2018-201D --flavor=woff2 --output-file="${1:-public/assets/fonts/archivo-poster.woff2}"
