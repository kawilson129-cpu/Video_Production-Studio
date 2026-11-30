# Earshot local audio tools

Official source: `Leonxlnx/earshot`, MIT, package version 1.0.0 at inspection. Two official agent skills (`earshot`, `real-sound`) are installed. **Do not install the unrelated PyPI package named earshot.** The local source is installed into a dedicated environment under `engines/earshot/.venv`; the studio's private CPython 3.12 interpreter is under `engines/runtime/python312` because the system Python was 3.9 and upstream requires ≥3.10.

```bash
npm run audio:doctor
node scripts/earshot.mjs make "a soft success sound for a finance app" --session SESSION -o audio/success.wav --json
node scripts/earshot.mjs describe /absolute/path/to/audio.wav --session SESSION --json --out qa/earshot-description.json
node scripts/earshot.mjs timeline /absolute/path/to/film.mp4 --session SESSION --json --out qa/earshot-timeline.json
```

These are local CPU operations, not paid API generations. Synthesis uses Earshot's code catalog; the listening extra uses CLAP text/audio embeddings and AudioSet tags. It can describe, match, rank, compare and analyze soundtrack events, and reports its own limits. A model's classification or match score is not proof of human listening or a transcript of speech.

The wrapper keeps model/cache/Numba/Matplotlib files inside this studio, uses the studio FFmpeg binaries and pins local model folders. It sets offline flags after setup to prevent surprise downloads. Model revisions: CLAP `laion/larger_clap_general` at `16c8cc3159a3c8a31e8ff5ef1f66b0d9ab3667db` (Apache-2.0); AST `MIT/ast-finetuned-audioset-10-10-0.4593` at `f826b80d28226b62986cc218e5cec390b1096902` (BSD-3-Clause). Roughly 1.1GB of weights are stored once and reused. Provider metadata and file integrity records are retained. Safetensors is used; no remote model code is enabled.

Installation follows upstream's documented clone + virtualenv + local pip method with listen/measure/images/mcp extras, adapted to the sandbox by downloading verified platform wheels first and installing with pip offline. The declarative setuptools build configuration was inspected. No downloaded shell install script was executed. `scripts/prepare-python-deps.py` is a bootstrap planner for this macOS arm64 Python 3.12 environment; other platforms need their own compatible wheels/interpreter. The CLI wrapper resolves studio paths dynamically.

MCP is optional; the studio agent can use the CLI immediately. A normal-terminal user may register `node /absolute/studio/path/scripts/earshot.mjs mcp` as a local MCP command. Global Codex configuration writes are restricted from this agent, so no unverified global server registration is claimed.

Do not use Earshot's optional Gemini/LLM extra without authorization; it requires an external key and may cost money. No such provider is configured. Inspect the actual doctor/smoke-test reports for installed readiness; source or model files alone do not establish that listening works.
