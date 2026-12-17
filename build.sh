#!/bin/sh
# Edite css/lf2.css e rode: sh build.sh  (gera css/lf2.min.css, que é o arquivo usado pela página)
cd "$(dirname "$0")" && npx -y csso-cli@4 css/lf2.css --no-restructure -o css/lf2.min.css && echo "ok: css/lf2.min.css"
