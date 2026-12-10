#!/bin/bash
cd "$(dirname "$0")"
echo "Starting your site at http://localhost:3000 (needs Node.js)"
(sleep 2; open http://localhost:3000 2>/dev/null || xdg-open http://localhost:3000 2>/dev/null) &
npx --yes serve . -l 3000
