# Independent Video Production Studio

A reusable local studio for launches, trailers, product demos, explainers, portfolios, social promos, kinetic typography and animated presentations. Source projects stay outside this workspace and are inspected read-only. Shared dependencies are installed once here; each production has its own assets, branding, compositions, previews, renders and QA.

**First film:** [DeRexi — A New Standard](sessions/derexi-graduation-2026/brief.md), for Kiona Wilson's December 3, 2026 graduation.

From this directory:

```bash
npm run doctor
npm run preview -- --native
```

Open [the offline interactive preview](sessions/derexi-graduation-2026/previews/index.html) in Chrome. It includes a scrubber, play/pause and optional sound. It needs no server, account or extension. Remotion source is in [Film.tsx](sessions/derexi-graduation-2026/composition/Film.tsx); the native fallback is [native.mjs](sessions/derexi-graduation-2026/composition/native.mjs).

```bash
# Standard editable Remotion Studio, on a host that permits browser/server processes:
npm run preview
npm run render -- --composition DeRexi60
npm run render -- --composition DeRexi30
npm run render -- --composition DeRexi15
npm run render -- --composition DeRexi60Fallback

# Browser-free delivery adapter used in this restricted agent environment:
npm run render -- --native --cut 60 --fps 60
npm run render -- --native --cut 30 --fps 60
npm run render -- --native --cut 15 --fps 60
npm run render -- --native --cut 60 --fps 30
npm run render -- --native --cut 60 --fps 30 --preview
npm run render -- --native --cut 60 --silent
npm run frames -- --native
```

DeRexi output folder: `sessions/derexi-graduation-2026/renders/`. The named graduation master is `DeRexi-A-New-Standard-1080p60.mp4`. The native adapter is a separately authored SVG/Sharp/FFmpeg implementation of the same storyboard. It does not execute React, convert OpenMotion projects, or claim pixel-identical interoperability. Its camera is orthographic; Remotion supports the authored perspective treatment.

Start a future production:

```bash
npm run new -- --name "Product launch" --source "/path/to/external/project" --type product-launch --duration 30
npm run new -- --name "Repository showcase" --source "https://github.com/owner/repo" --type portfolio --duration 30
npm run new -- --name "An original story" --brief "A cinematic story about exploration" --type trailer --duration 60
npm run new -- --name "Social explainer" --brief "Explain the verified source material" --type explainer --duration 15 --ratio 9:16
npm run skills -- cinematic typography
```

`new` prints a unique session ID and runnable preview/render commands. A folder path is resolved dynamically and recorded in `source.json`; a URL is recorded for read-only inspection using authorized GitHub access or a session-local source checkout. It does not download, execute or install the source automatically. This prevents accidental source side effects and unreviewed asset use. Replace starter copy with verified content, select/import approved assets, load a brand kit, and develop its brief/storyboard/Motion.md before rendering. The starter is executable, not a finished custom film.

Open this workspace in Codex and say: **“Use [external folder] to create a 30-second cinematic product launch.”** [AGENTS.md](AGENTS.md) supplies the permanent production workflow and routes only the relevant skills. The studio never needs rebuilding for a new subject.

All seven requested projects are retained locally under `engines/vendor/`, with licenses and source trees. Remotion, HyperFrames and OpenFilm published runtimes are installed in shared `node_modules`. OpenMotion's source, template library and public skills are available; its full application/MCP service has not been started. Bang Motion and Product Launch Motion are skills, and Awesome Opus is a reference/prompt collection. See [capabilities](docs/capabilities.md), [skills](docs/skills.md), [upstream audit](docs/upstream-audit.md), and [host limits](docs/environment.md).

**New Mac or Windows laptop:** follow [NEW-COMPUTER.md](docs/NEW-COMPUTER.md). Run `node scripts/setup.mjs --libraries --browser` after cloning. Skills, finished films, fonts, approved assets and editable source are checked in; dependencies, upstream snapshots and model weights are recreated locally. See [current handoff and remaining limits](docs/STUDIO-STATE.md), [publication receipt](docs/publish-result.json), and [rights notices](NOTICE.md).

Optional audio tools are now installed: [Openverse search/import](docs/openverse.md) and [Earshot local synthesis/listening](docs/earshot.md), plus [ElevenLabs and Fish skills/connections](docs/audio-providers.md). There are 57 studio-routed skills.

```bash
npm run audio:doctor
node scripts/openverse.mjs search "cinematic whoosh" --session SESSION --license cc0
node scripts/earshot.mjs describe /path/to/audio.wav --session SESSION --json --out qa/audio-analysis.json
```

Use [the finished-film player](sessions/derexi-graduation-2026/previews/watch.html) to review the master and short cuts. Restore Earshot once with `node scripts/setup.mjs --earshot`; reuse it across productions. Never copy Python environments or Node binaries between operating systems.
