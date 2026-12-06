#!/bin/zsh
# Build and publish the static site to the gh-pages branch (GitHub Pages).
set -e
cd "$(dirname "$0")"
NEXT_TELEMETRY_DISABLED=1 npm run build >/dev/null
cd out && rm -rf .git && git init -q -b gh-pages && git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f https://github.com/mmmholy/amiraktrading-site.git gh-pages
echo deployed
