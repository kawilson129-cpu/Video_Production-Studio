# Move this studio to another Mac or Windows laptop

Repository: https://github.com/kawilson129-cpu/Video_Production-Studio

The checked-in DeRexi films, approved assets, fonts, compositions, 57 skills and production documents are self-contained. You do not need Kiona-629 to watch or render the existing film. Future source projects remain outside this studio. Node modules, Python environments, large upstream source snapshots and model weights are restored locally once, then reused for every session.

## 1. Install prerequisites and clone

Install Git, Node.js **22.18 or newer**, and **Python 3.12** from their official installers. Python is needed for reference-library restoration and optional Earshot, not for watching the films. Use a current macOS on Apple Silicon/Intel or Windows 10/11 **x64**. Windows ARM and Linux are not validated here. On Windows, enable Git long-path support with `git config --global core.longpaths true` if cloning reports long paths; use a short path such as `C:\Studio`.

macOS Terminal:

```bash
cd ~/Desktop
git clone https://github.com/kawilson129-cpu/Video_Production-Studio.git
cd Video_Production-Studio
node scripts/setup.mjs --libraries --browser
```

Windows PowerShell:

```powershell
cd $HOME
git clone https://github.com/kawilson129-cpu/Video_Production-Studio.git C:\Studio
cd C:\Studio
node scripts/setup.mjs --libraries --browser
```

`--libraries` restores all seven original reference repositories at recorded commits, plus Earshot/Openverse reference source. It downloads reviewed source archives and extracts regular files up to 4 MiB; it does not execute upstream installers. Library media has separate rights. `--browser` installs Remotion's local browser. Omit both flags for the smaller core setup. Setup uses the committed npm lockfile, disables lifecycle scripts, and installs host-specific native binaries under this studio. It can take several minutes and requires internet and disk space.

Official installers: [Node.js](https://nodejs.org/en/download), [Python](https://www.python.org/downloads/), [Git](https://git-scm.com/downloads). These programs are prerequisites; the setup script does not install system software or create accounts.

## 2. Check, preview and render

```bash
npm run doctor
npm run check
npm run skills -- cinematic typography
npm run preview
```

Open `sessions/derexi-graduation-2026/previews/watch.html` for the delivered MP4s, or `previews/index.html` for the offline interactive composition. Both work without a server. Remotion Studio uses localhost port 3000. If a sandbox prevents Chrome/server startup, use:

```bash
npm run preview -- --native
npm run render -- --native --cut 60 --fps 60
```

Editable Remotion renders:

```bash
npm run render -- --composition DeRexi60
npm run render -- --composition DeRexi30
npm run render -- --composition DeRexi15
npm run render -- --composition DeRexi60Fallback
```

Rendering writes new output files inside the session; it does not overwrite the named delivery masters unless you explicitly select those paths. The checked-in native delivery films have already received transition correction, audio gain adjustment and QA. A fresh render requires its own final QA. HyperFrames/OpenFilm are separate adapters, not automatic converters of the Remotion project.

## 3. Optional local audio tools

```bash
node scripts/setup.mjs --earshot
npm run audio:doctor
```

This creates a fresh Python environment for this OS, installs the pinned Earshot source with CPU listening/measurement/image/MCP extras, copies platform FFmpeg/FFprobe binaries without requiring Windows symlink privileges, and downloads about 1.1 GB of SHA256-verified, pinned CLAP/AST model files. It does not configure Gemini or any paid API. Do not copy the old `.venv`, `node_modules`, runtime interpreter or `engines/earshot/bin` between operating systems. If pip cannot resolve the recorded macOS constraints on a future OS/Python version, preserve the error and deliberately review/update the constraints; do not silently report a successful installation.

```bash
node scripts/openverse.mjs search "cinematic whoosh" --session SESSION --license cc0
node scripts/earshot.mjs describe "path/to/audio.wav" --session SESSION --json --out qa/audio-analysis.json
```

Openverse anonymous search needs no account. Downloads require item-license review and attribution. See [Openverse](openverse.md) and [Earshot](earshot.md). Model-based analysis is not human listening.

## 4. Codex, skills and provider accounts

Open the cloned folder as the Codex workspace and ask it to read `AGENTS.md` and `docs/STUDIO-STATE.md`. The **57 skill packages are already included** under `skills/`; no reinstall is needed for the documented AGENTS routing. For optional conventional Codex discovery, follow `docs/skills.md` from an unrestricted terminal. Use the search registry instead of loading every reference document.

ElevenLabs/Fish OAuth and plugin configuration live in your personal Codex installation and **are not in Git**. Sign in again on a new device. Only run these commands if the corresponding integration is absent:

```bash
codex plugin marketplace add elevenlabs/plugin
codex mcp add elevenlabs --url https://api.elevenlabs.io/v1/mcp
codex mcp login elevenlabs
codex mcp add fish-audio --url https://api.fish.audio/mcp
codex mcp login fish-audio
```

For the full ElevenLabs plugin, install/enable it through Codex's plugin interface after registering its marketplace. MCP-only configuration is an alternative. Refresh/reopen Codex for tool discovery; verify by listing voices before generation. No paid call, cloning operation, subscription or new account is part of this setup. See [provider status](audio-providers.md).

## 5. Make any future video

```bash
npm run new -- --name "My launch" --source "C:\Projects\MyProduct" --type product-launch --duration 30
npm run new -- --name "My trailer" --brief "An original cinematic story" --type trailer --duration 60
npm run new -- --name "Repository demo" --source "https://github.com/owner/project" --type demo --duration 30
```

On Mac use a local path such as `/Users/yourname/Projects/MyProduct`. The command prints the new unique session and its preview/render commands. Inspect source read-only, verify features and rights, select a separate brand kit, then develop the brief/storyboard/Motion.md and editable composition. Other supported types: explainer, portfolio, social, typography and presentation; `--ratio 9:16` supports vertical starters. No new studio installation is needed per video.

Historical `source.json`/QA records intentionally retain the original machine's provenance paths. Those are evidence, not reusable path configuration. For fresh source inspection on another laptop, record the new path and import only approved assets. Never create dependencies or production files in the source project.

## Existing original folder: finish standard Git discovery

The agent sandbox blocked writing the root `.git` file. Git metadata and `origin` were therefore prepared in `.cache/studio-git`. In the original folder, run from a normal Terminal:

```bash
node scripts/repository.mjs connect
git status
```

Fresh clones already have a standard `.git` directory and do not need this step. The wrapper `node scripts/repository.mjs status` works with the original alternate metadata. Never force-push or replace unrelated history. See `docs/publish-result.json` for the actual publication status rather than assuming a push succeeded.
