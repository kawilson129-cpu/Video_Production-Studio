# Brand kits

One directory per client/brand. Each kit holds BRANDKIT.md, tokens, approved logo/font assets, notices and any native font outlines. Session source.json and asset manifests record the exact asset provenance used. New productions can load an existing kit with `--brand <slug>`; decisions specific to a film stay in that session's Motion.md.

Local brand fonts use `<family-with-hyphens>-400.ttf`; `node scripts/build-font-outlines.mjs <slug>` creates browser-free SVG glyph outlines. Retain the font licenses. Do not transfer another client's identity into a new session by default.
