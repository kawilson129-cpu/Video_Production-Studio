# Studio handoff — November 30, 2026

User's current priority: back up this independent studio to `kawilson129-cpu/Video_Production-Studio` and make it reusable on Mac/Windows. Commit/push to this studio repository is explicitly authorized. External Kiona-629 remains read-only. Do not move this studio into it. Read `docs/publish-result.json` for publication status, then `docs/NEW-COMPUTER.md` for restoration.

## Continue here

The original DeRexi cut is preserved as V1. The user selected concept C from the [template studies](../sessions/derexi-v2-template-studies/templates.md). The current 30-second [Spark checkpoint](../sessions/derexi-v2-template-studies/previews/launch.html) improves screenshot framing and uses a brighter, original 128 BPM score. It passed technical QA, but the user says it still falls short creatively. Treat it as a checkpoint, with creative approval for final delivery still open. LangEase and Numtera remain references for stronger audience engagement. The [earlier original studies](../sessions/derexi-v2/previews/watch.html) remain available. See the [resource audit](RESOURCE-AUDIT.md) for optional dependencies.

## Completed

- Shared Remotion 4.0.548, HyperFrames 0.10.2 and OpenFilm 0.5.0 npm runtimes, pinned lockfile; isolated adapters/templates and deterministic reusable motion components.
- All seven initial repositories inspected with source revisions/licenses recorded. OpenMotion skills/template/reference library is available; its full app/MCP server is not built or running. Awesome Opus supplies inspiration/prompts; not every reference is executable code.
- 57 studio-routed skills checked into `skills/`, including ElevenLabs, Fish, Earshot and Openverse guidance. Root AGENTS.md provides permanent workflow and selective discovery. `npm run skills -- KEYWORDS` searches the registry.
- DeRexi brand kit, fonts/OFL notices, editable React composition and independently authored native fallback, storyboard/Motion.md, verified features, authentic approved screenshot copies and asset provenance.
- V1 backup master: `sessions/derexi-graduation-2026/renders/DeRexi-A-New-Standard-1080p60.mp4`; 30s and 15s cuts and a 1080p30 fallback are in the same folder. Original locally synthesized music, no stock/paid-generation dependency. Graduation is December 3, 2026.
- Offline scrubber at `sessions/derexi-graduation-2026/previews/index.html`; actual MP4 player at `previews/watch.html`, plus a lightweight 540p preview. Remotion bundle builds; this sandbox blocks ordinary browser/server subprocesses, so delivered films used the SVG/Sharp/FFmpeg adapter. No unsupported framework conversion is claimed.
- Encoded MP4 QA passed: full master 60s, 1920×1080, 60fps, all 3600 frames decoded, H.264/yuv420p, AAC 48kHz stereo, no detected black frames or excessive frame jumps; measured -16.01 LUFS, -2.61 dBTP. Cuts and 30fps fallback also passed their QA reports. Full-size frames and transitions were visually inspected/refined. Source copies and read-only evidence match original hashes.
- Openverse anonymous API search and selected CC0 whoosh download tested, attributed and hash-recorded in `sessions/studio-audio-verification-20261130/`; original publisher license verified. This did not change the DeRexi soundtrack.
- Earshot is installed in a private Python 3.12 environment with CLAP/AST model weights (about 1.1 GB). Doctor passed with actual model loading/inference, local success-sound synthesis passed, and model-based description of the short Openverse whoosh passed. These reports are in the audio verification session.
- Portable setup/restore scripts and pinned source/model download manifests. Dependencies, caches, model weights and upstream vendor snapshots are deliberately recreated rather than committed. Finished delivery films, original score and preview artifacts are retained in Git.

## Pending / limits to preserve honestly

1. **Full-film Earshot listening did not complete**: earlier full-film and 10-second MP4 attempts exited 1 with no JSON and empty logs. Exact cause was not established. Short-WAV model analysis does work. The wrapper now reports process signals and `scripts/review-audio.py` offers sequential windows, but that route has not yet been validated. Do not claim full-film model or human listening; audio decoding/loudness QA passed.
2. **ElevenLabs/Fish**: user reported successful OAuth; ElevenLabs plugin 0.4.0 installed/enabled and both MCP configurations present. Neither service's tool set is exposed in this active task. Reopen/refresh Codex, then verify read-only voice listing. No billable provider generation or cloned voice was used. Never copy personal tokens into this repository.
3. **Mac/Windows portability**: runtime resolution and executable suffixes are implemented, Windows setup uses native npm binaries/CPU Python wheels and copies media tools. Original host is macOS arm64; Windows instructions/scripts have static checks, not a real Windows execution test. State compatibility as supported setup, not verified parity. Python dependency constraints may need a deliberate platform update if a wheel is unavailable.
4. **Git metadata**: root `.git` creation was denied by the sandbox; alternate metadata is in `.cache/studio-git`, origin set to the authorized studio repo. The normal-terminal `node scripts/repository.mjs connect` creates the Git pointer. Fresh clones need no workaround. Consult publication receipt for actual remote state.
5. Implemented UI/source capabilities are documented in the session; live provider availability, delivery of email, production readiness, financial/compliance certifications, customer metrics and endorsements are unverified and must not be invented. Screenshots contain explicitly labeled synthetic demonstration data.

## Resume commands

```bash
node scripts/setup.mjs --check
npm run doctor
npm run check
npm run preview -- --native
npm run skills -- product launch
```

Original source provenance: `/Users/adult/Desktop/Kiona-629/derexi-policy-pilot`. Reusable scripts resolve the studio root dynamically. Existing renders do not require that path to exist. New sessions may use any external local directory, GitHub URL or standalone brief. See README for preview/render/new-session commands and `docs/NEW-COMPUTER.md` for first-time setup.
