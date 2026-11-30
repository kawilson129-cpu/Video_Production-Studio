# Capability registry

| Project | Local installation | Role and execution boundary |
|---|---|---|
| Remotion | Runtime 4.0.548; 14 public skills; source snapshot | Default React/TypeScript timeline, reusable components, Studio, deterministic renders. Individual license terms permit this personal production. |
| HyperFrames | Runtime 0.10.2; 9 public skills; source and blocks | Separate HTML/GSAP/seekable compositions and rendering. Native `hf-seek` contract is retained. No implicit React conversion. |
| OpenFilm | Runtime 0.5.0; entry/Film/Media/Canvas skills; source/library | Separate `film.html` tracks, deterministic page `frame(t)`, timeline editing and postproduction. Community assets have item-specific licenses. |
| OpenMotion | Source, 9 public skills, full indexed local library | Reference analysis, storyboarding, Motion.md and source starters. Full application/MCP service is not launched; native runtime/schema/Node and service requirements are separate. |
| Bang Motion | Official skill package and starter/reference source | Continuous scenes, kinetic typography and browser motion recipes; optional GSAP/Puppeteer/FFmpeg export. |
| Product Launch Motion | Official v2 skill/reference source, v1 legacy in upstream snapshot | Persistent UI shape, closed-form springs, cursor-driven motion, music-first design. Its Playwright/FFmpeg subframe pipeline is distinct from Remotion; no motion-blur claim for this fallback film. |
| Awesome Opus 5.5 Videos | Local collection, data/prompts and search index | Searchable inspiration and prompt patterns. It is not an engine and does not supply executable source for every linked example. Linked videos/music retain original owners' rights. |
| Native studio fallback | Shared SVG motion helpers, Sharp 0.35.6, local FFmpeg | Browser-free orthographic capture and H.264/AAC encode; explicitly authored session code. Solves the restricted host's browser-launch limitation. |

Use `node scripts/studio.mjs engine hyperframes --help` or `node scripts/studio.mjs engine openfilm --help` for installed CLI help. Build their own projects inside a session subdirectory; use local assets and their documented project format. Cross-engine exchange uses rendered clips or independently authored adapters, not shared unvalidated timeline objects. `engines/` is infrastructure; brand-specific fonts, assets, copy and decisions live in brand kits/sessions.
