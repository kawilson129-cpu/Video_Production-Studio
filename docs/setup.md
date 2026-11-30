# Setup, restore and upgrade

For the complete Mac/Windows clone-and-restore workflow, use [NEW-COMPUTER.md](NEW-COMPUTER.md).

Keep the entire studio directory outside client projects. Scripts derive its root from their own location; only session `source.json` and local QA records contain machine-specific provenance paths. Do not move or install anything into Kiona-629.

```bash
npm ci --ignore-scripts --legacy-peer-deps
npx remotion browser ensure
node scripts/install-skills.mjs
python3 scripts/index-library.py
npm run doctor
```

Node packages and the lockfile are shared; do not run installs inside sessions or source repositories. Native platform dependencies resolve with the host OS/architecture. Remotion's browser cache lives under `node_modules/.remotion`; the browser-free adapter requires no Chrome. FFmpeg/FFprobe are resolved from `@remotion/compositor-<platform>-<arch>`. Use `node scripts/studio.mjs media ffmpeg …` or `… ffprobe …` to get the right dynamic-library environment.

All seven source archives are retained in `.cache/downloads/`; selected runnable source, skills and libraries are expanded under `engines/vendor/`. The snapshots omit protected agent-configuration directories, symlinks and individual files over 4MB, so large sample media and some development-only files are not an installed runnable monorepo guarantee. Package runtimes come from npm. Restore those snapshots using `python3 scripts/restore-sources.py` or `node scripts/setup.mjs --libraries`. `.gitignore` excludes large downloads, vendor source and dependencies; selected final delivery films and previews are explicitly included. The upstream audit records source commits and license paths. The index keeps media/template readiness separate from code availability.

Normal future work needs no setup again. Upgrades are intentional maintenance: re-inspect upstream README, licenses, dependencies and scripts, update pins, reinstall selected skills, re-index and smoke-test an isolated session. Do not automatically run upstream self-updaters, install scripts, paid generation, provider onboarding or host-level MCP installers.

Source records can point to any local directory or GitHub repository. `new` records the source without executing it. Inspect and copy only appropriate assets with a manifest, or fetch a read-only archive to that session's `source-checkout/`. Never execute scripts or read secrets from arbitrary input repositories.

Remotion's license is source-available with eligibility limits; this individual graduation film fits its free-license category. Check the stored license before future use by a larger for-profit organization. Apache/MIT software licenses do not transfer rights to example media, voices, brands or linked reference films. Inspect item notices before reuse. Current music is original CC0 synthesis; the local font files and derived glyph outlines retain SIL OFL notices.
