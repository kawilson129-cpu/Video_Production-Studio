# DeRexi V2 template studies

The earlier studies and V1 remain available. These three proofs execute adapted upstream motion code. Review all three in [the comparison player](previews/watch.html) before choosing a full-film direction.

| Proof | Executable source | What was carried over | Dependencies and fit |
| --- | --- | --- | --- |
| A · Policy in Focus | [HyperFrames Camera Dolly Zoom](https://github.com/heygen-com/hyperframes/blob/ef8726bc39a62f735b013b8f8b935f0ce6261990/registry/blocks/camera-dolly-zoom/camera-dolly-zoom.html) | GSAP proxy tween and camera distance / focal-length solve. The port projects authentic Assistant, Library and Policy Health screenshot planes into SVG. | Apache-2.0. Upstream HTML uses DOM/CSS 3D + GSAP. Port uses GSAP 3.15, SVG and Sharp. Strongest architectural depth. [MP4](previews/dolly.mp4) |
| B · The Gold Signal | [OpenMotion Orbit Launch](https://github.com/nexu-io/openmotion/blob/895ce6ba53627e11e3ecac4376ac0254051c3b8c/library/templates/catalog/motion-orbit-launch/source/preview.html) | Original cubic ease, time windows, and angular signal path exposed as pure coordinates, then expanded into an iris opening onto Policy Health. | Apache-2.0 per source manifest. Upstream is a standalone HTML motion example. Port requires SVG and Sharp. Strongest wordmark/opening device. [MP4](previews/ring.mp4) |
| C · The Policy Question | [HyperFrames AI Chat Reveal](https://github.com/heygen-com/hyperframes/blob/ef8726bc39a62f735b013b8f8b935f0ce6261990/registry/blocks/ai-chat-reveal/ai-chat-reveal.html) | Original recorded key-gap array, GSAP text steps and send offset drive a widening composer frame that reveals the authentic Assistant result. | Apache-2.0. Upstream HTML uses DOM + GSAP. Port uses GSAP, SVG and Sharp. Strongest product narrative. [MP4](previews/workflow.mp4) |

Changes to copied motion code are described in composition/upstream-motion.mjs. License texts are in licenses/. Base HTML demos were inspected as source. Verification applies to the port in the studio SVG renderer, with no browser or GPU requirements. This is one full motion example and two composable blocks.

OpenMotion's named 20-second Product Promo was not verified. OpenFilm's installed library has filter/text primitives and the existing V1 adapter is useful for postproduction. Awesome Opus 5.5 has local prompt and reference data. Product Launch Motion has an executable legacy HTML skeleton and informs the continuous UI handoff, but the selected chat block offers a measured typing cadence and clearer scene fit. Remotion remains available for the final cut. The unused candidates and additional tool audit are indexed in the [resource audit](../../docs/RESOURCE-AUDIT.md).

The three genuine screenshots retain V1 source provenance in source.json and use synthetic demonstration data. The products are presented through screenshot layers and a staged typing beat. Each cue bed is an original locally synthesized track with accents timed to the motion. Human listening and creative approval remain open.

To reproduce, run composition/audio.py. From the studio root, set DEREXI_CONCEPT to dolly, ring or workflow and run scripts/native-render.mjs with --session derexi-v2-template-studies --fps 30 --scale .666667 --max-frames 270 --silent and an explicit intermediate output path. Mux the matching WAV as stereo AAC using the studio FFmpeg. Run scripts/qa-video.mjs on the resulting MP4.

## Technical review

All three exports are 1280×720 at 30 fps and nine seconds long. Each decoded 270 frames, with no black frames detected, and contains AAC audio. Representative frames were inspected. Shuffled frame seeks returned identical scene markup for all three designs. Reports and inspection stills are in qa/. Listening and selection remain open.

## Approved cut

The user selected C. The 30-second edit opens on “Who makes the call?” and moves into the Assistant’s escalation to a policy owner (0–8.5s), Policy Library (8.5–16.8s), Policy Health (16.8–24.3s), and the DeRexi wordmark (24.3–30s). The reference links inform the goal of an immediate hook, fast arrival at product proof and motivated transitions. The sources below are recorded as visual benchmarks. Interface footage uses verified captures and the typing is staged. The approved render route uses the same deterministic GSAP clock and SVG/Sharp pipeline as the proof. Audio uses a locally synthesized bed and hits mapped to the reveal timings.

Run `python3 sessions/derexi-v2-template-studies/composition/audio.py`, then render with `DEREXI_CONCEPT=approved`, `--cut 30 --fps 30 --silent` and session `derexi-v2-template-studies`. Mux `public/audio/approved.wav` with FFmpeg and measure the delivered file with `scripts/qa-video.mjs`.

User-supplied launch references for future visual comparison:

- [LangEase product launch](https://www.youtube.com/watch?v=SgmuplXU2iY)
- [Numtera product launch](https://www.youtube.com/watch?v=awUYikrGsKk)

Titles were verified. The pages did not expose footage for shot-level analysis in this session.

## Spark revision

User feedback called for intact policy wording and a brighter soundtrack. The Assistant retains the full question and routing explanation. The Policy Library keeps all five visible sections and repeats the key requirement in presentation-size text. Policy Health retains the dashboard and its lower “Needs attention” panel, with the three category names promoted to the left column. UI uses proportional fit and opaque reveal panels to keep adjacent screen states separate.

The revised score is original 128 BPM electronic production generated by `composition/launch-score.py`. It layers syncopated bass, bright major-key plucks, kick, hats and claps, with extra accents at picture handoffs. The previous MP4 is preserved. The revised delivery is `renders/DeRexi-V2-Spark-1080p30.mp4`.

The user requested a GitHub checkpoint and said the Spark edit still falls short of their creative target. Technical QA passed. Final creative approval remains open. Preserve the current MP4s and use their sources as a starting point for the next review.
