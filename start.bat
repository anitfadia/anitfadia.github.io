@echo off
echo Starting your site at http://localhost:3000 (needs Node.js)
start "" http://localhost:3000
npx --yes serve . -l 3000
