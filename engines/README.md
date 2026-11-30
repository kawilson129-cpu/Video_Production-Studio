# Engine boundaries

Shared npm dependencies live at the studio root. Upstream selected source snapshots live in `vendor/`; their READMEs/licenses are retained. Brand-specific values belong in `brand-kits/` and session compositions.

`remotion/` contains reusable React components. `native/` contains deterministic SVG helpers with a separate FFmpeg adapter; it is used when browser execution is blocked. `templates/hyperframes/` and `templates/openfilm/` preserve those engines' documented native formats. Supply local GSAP to a new HyperFrames session by copying the installed `node_modules/gsap/dist/gsap.min.js` into that session's `assets/`; do not rely on a runtime CDN.

OpenMotion's skills/library/source are installed in `vendor/openmotion`. Its full application, MCP and server dependencies are separate from the studio's Remotion workflow and remain unlaunched on this host. Templates/catalog entries retain their own verification status. Select only a verified-compatible starter; keep raw reference media out of deliveries unless licensed.
