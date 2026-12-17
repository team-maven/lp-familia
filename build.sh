#!/bin/sh
# Edite css/lf2.css e rode: sh build.sh
# 1) purgecss tira regras que a página não usa  2) csso minifica  ->  css/lf2.min.css (arquivo usado pela página)
# Classe nova adicionada só por JavaScript? Coloque no safelist de purgecss.config.cjs.
cd "$(dirname "$0")" || exit 1
mkdir -p .build
npx -y purgecss@6 --config purgecss.config.cjs --output .build/ || exit 1
npx -y csso-cli@4 .build/lf2.css --no-restructure -o css/lf2.min.css && rm -rf .build && echo "ok: css/lf2.min.css"
