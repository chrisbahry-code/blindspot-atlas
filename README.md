# Blindspot Atlas

A star map of 201 cognitive biases. Chart them one at a time, then test yourself on them.

Live site: https://blindspotatlas.space

## What this is

A static website. There is no server, no account system and no tracking. Everything a visitor does is stored in their own browser. The encrypted backup in the SAVE panel is how progress moves between devices.

## How it is published

GitHub Pages serves the files in this repository as they are. There is no build step.

Settings > Pages > Source: Deploy from a branch > `main` > `/ (root)`

## Updating the site

Replace the changed files in this repository. `sw.js` changes with every release, and that is what tells browsers to fetch the new version.

## Credits and licence

Based on the Cognitive Bias Codex by Buster Benson and John Manoogian III, licensed CC BY-SA 4.0. The bias dataset here is revised and extended from it and is offered under the same licence.

Third-party code and fonts shipped with the site are listed in `THIRD-PARTY.md`.
