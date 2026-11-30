# Upstream audit

Inspected current README, SKILL.md locations, documented public skills, package manifests, install methods and license files on November 30, 2026. Local archive snapshots and tree/commit records are preserved. No remote shell installer was executed.

| Repository | Source commit | License | Method / studio role |
|---|---|---|---|
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | `5dc79e68e4d0` | Remotion source-available; individual/small-company free eligibility; company license in other cases | npm remotion/@remotion/cli; npx create-video; official skills; default |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `ef8726bc39a6` | Apache-2.0 | npm hyperframes; npx skills add heygen-com/hyperframes; HTML alternative |
| [openfilm/openfilm](https://github.com/openfilm/openfilm) | `c78f6b00a8d3` | MIT | npm openfilm; npx skills add openfilm/openfilm; optional desktop/plugin; timeline/postproduction |
| [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | `895ce6ba5362` | Apache-2.0; third-party notices remain | source npm ci/build:studio; official skills; full app not launched; motion docs/templates |
| [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) | `c1aa65e921c9` | MIT | documented manual clone/AGENTS routing; official Skills CLI local copy; continuous/kinetic |
| [AbubakrChan/product-launch-motion](https://github.com/AbubakrChan/product-launch-motion) | `edbfb105382f` | MIT | npx skills add AbubakrChan/product-launch-motion; Playwright+FFmpeg; premium UI motion |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | `92aee2f586ac` | MIT for collection; linked media independent | clone/download reference collection; no SKILL.md or engine; searchable inspiration |

Runtime pins: Remotion 4.0.548, HyperFrames 0.10.2, OpenFilm 0.5.0, GSAP 3.15.0, Playwright Core 1.64.1, Skills CLI 1.9.0, Sharp 0.35.6. Node package dependencies and exact transitive versions are in package-lock.json. Upstream root package manifests may describe development versions; installed runtime pins are authoritative.

Relevant prerequisites: Remotion needs Node/React/browser/media binaries; HyperFrames Node ≥22.19 + browser/FFmpeg; OpenFilm Node ≥22.2 + Playwright/FFmpeg; Product Launch Motion documents Node ≥20/Playwright/FFmpeg and optional NumPy analysis. The original score here uses Python standard library, no media service. OpenMotion source README currently specifies Node 26.11.1; its full app is not validated on this host.

Installation review: official public skill folders were copied using the official Skills CLI with telemetry off; executable template/render code is only run when selected and reviewed. OpenMotion install.sh was inspected and intentionally not executed because it installs/registers a full app and host plugin. No third-party install script, account, paid provider, hosted generation or global agent configuration change was used.

Media: stored OpenFilm library notice says community media has per-item licenses; its included neutral editor assets are CC0 and fonts OFL. Awesome Opus MIT covers the collection, not the copyright of linked social films/music. OpenMotion templates include individual notices and reference-evidence assets; inspect readiness and rights before reuse. No third-party film/audio appears in the DeRexi delivery.
