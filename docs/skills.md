# Skills and discovery

The official `skills@1.9.0` CLI installed the local upstream packages in copy mode: `node scripts/install-skills.mjs`. It runs the documented `skills add <local-source> --agent openclaw --copy --yes` method because that agent's conventional project target is exactly `skills/`. This is a folder-layout choice; no OpenClaw runtime is required or claimed installed. `skills-lock.json` records local source paths and content hashes. Telemetry is disabled.

Codex uses the explicit root AGENTS.md routing, a method documented by Bang Motion and supported by agent project instructions. The protected `.agents/` folder could not be created in this host; no global configuration was changed. To use automatic Codex skill enumeration on an unrestricted host, run the same official CLI with `--agent codex --copy --yes` for selected packages, or place/link the packages under the workspace `.agents/skills/`. Avoid duplicate installations with the same name. A host catalog refresh/reopen may be required; the root routing works in subsequent studio turns.

Installed production packages: Remotion's 14 public skills; HyperFrames' 9 published skills; OpenMotion's 9 public workflow skills; OpenFilm entry + Film/Media/Canvas; Bang Motion; Product Launch Motion. The additional studio-reference-search entry makes **39** routable packages. Figma, cloud/media-generation or paid service features are optional and require their own prerequisites/authorization; installed instructions do not mean every remote service is connected.

Search `npm run skills -- <terms>`. `reference-library/catalog.json` includes 287 OpenMotion catalog entries, library skills/recipes, motion documents, 703 Awesome Opus video-reference records and matching prompt files, HyperFrames blocks and installed OpenFilm library items. Catalog entries identify draft/reconstruction status and license caveats. Read a result's entry before loading its supporting files.

Copied skills sometimes reference shared files outside their package. The canonical upstream tree in `engines/vendor/<repo>/` preserves those layouts. If a link in `skills/` is absent, follow its canonical upstream equivalent rather than guessing a tool or fabricating integration. OpenMotion's Motion.md is a creative specification, not an executable importer. Re-index with `python3 scripts/index-library.py` after intentional upgrades.

Optional audio setup added 12 ElevenLabs general skills, two plugin MCP workflow skills and Fish Audio API. There are now **54** studio-routed skill packages. See [audio providers](audio-providers.md) for OAuth/MCP versus API-key distinctions and the current connection state.

Openverse’s studio adapter skill and Earshot’s two official skills bring the current total to **57**. Openverse has no official agent skill in its monorepo; its focused studio skill follows the current API schema. Earshot skills were installed through the official Skills CLI from the local verified source.
