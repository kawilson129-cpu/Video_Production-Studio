# DeRexi launch recut

The first cut was rejected on creative quality. Keep its approved assets and verified product claims as source material. Develop a separate recut.

The [current V2 handoff](../../docs/DESIGN-FIRST.md) calls for three 8–10 second previews and creative approval. The sequence below is one concept to adapt.

## Original prototype idea

Prototype this sequence within the V2 preview length. Start with fragmented policy passages in depth. Close the distance between them with an accelerating camera move and resolve the arrangement into the champagne gold x. Carry the motion into an authentic Assistant interaction, then land on the source citation with enough time to read it. Use one clear sound accent on the reveal and a separate, subtle interaction cue. Judge pacing at real playback speed with sound before extending the sequence.

Pull from the installed OpenMotion catalog. Use `openmotion-push-in-type` for camera rhythm, `openmotion-dark-premium-poster` for lighting and `openmotion-premium-halo` for the handoff from brand to product. Inspect each recipe and available implementation before adapting it. Keep camera, type and UI timing seekable by frame. Three.js is a candidate for the opening and hero shots. Keep product text sharp in a separate layer.

## Install when home

- [yt-dlp](https://github.com/yt-dlp/yt-dlp) for obtaining authorized reference media or subtitles.
- [Full FFmpeg](https://ffmpeg.org/download.html) on PATH for general media work. The studio already bundles local media tools.
- Review and install an FFmpeg skill for editing, audio mixing, transcoding and inspection.
- [Agent Reach](https://github.com/Panniantong/Agent-Reach) for reference discovery. Review its installer and optional integrations first.

## Studio options

- [Three.js](https://threejs.org/) provides 3D cameras, meshes, materials and lighting. [Motion](https://motion.dev/docs) is a separate animation library. Evaluate it where it adds a specific effect.
- [Motion Anything](https://github.com/nexu-io/motion-anything) provides motion recipes and templates. Prototype selected recipes in their native environment before adapting.
- [Open Design](https://github.com/nexu-io/open-design) is a design workspace. Use design references for visual development.
- [React Bits](https://reactbits.dev/) and [21st.dev](https://21st.dev/) supply component source and examples. Bring in individual licensed pieces and adapt their timing for rendering.
- The exact “Explain Anything” repo is unconfirmed. [video-explainer](https://github.com/petergyang/video-explainer) is a candidate for a separate explainer workflow.
