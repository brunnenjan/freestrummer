#!/bin/sh
# Baut die App und veröffentlicht sie auf GitHub Pages (Branch gh-pages).
# Aufruf: npm run deploy
set -e
cd "$(dirname "$0")/.."
npx vitest run
npm run build
touch dist/.nojekyll
REMOTE=$(git remote get-url origin)
EMAIL=$(git config user.email)
cd dist
rm -rf .git
git init -q -b gh-pages
git config user.email "$EMAIL"
git add -A
git commit -qm "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -qf "$REMOTE" gh-pages
rm -rf .git
echo "Veröffentlicht: https://brunnenjan.github.io/freestrummer/"
