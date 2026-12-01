# Studio resource audit

Search the resource names and effect terms in this catalog. Verify the chosen file, license, pinned version and renderer before adding dependencies.

| Resource | Source and license | Host compatibility and decision |
| --- | --- | --- |
| yt-dlp | [yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/master/LICENSE), Unlicense for source. Distribution bundles may have other notices. | Absent from PATH. Index for authorized reference and subtitle retrieval. Current extraction may need a supported JS runtime and FFmpeg. |
| FFmpeg and FFprobe | [FFmpeg licensing](https://ffmpeg.org/legal.html). Distribution terms depend on enabled features. | FFmpeg 9.0 executes from Earshot. Remotion provides its own FFmpeg/ffprobe. System commands absent from PATH. See the installed Earshot, HyperFrames CLI and Product Launch Motion skills for media recipes. |
| Agent Reach | [MIT](https://github.com/Panniantong/Agent-Reach/blob/main/LICENSE) | Index only. Optional channels bring external tools and account config. No installer execution or channel verification. |
| Three.js | [MIT](https://github.com/mrdoob/three.js/blob/dev/LICENSE) | Index for cameras, materials and lighting. WebGL/WebGPU requires a compatible browser or render backend. Absent as a direct dependency. |
| React Three Fiber | [MIT](https://github.com/pmndrs/react-three-fiber/blob/master/LICENSE) | React 19 requires a compatible Fiber line such as v9. Test capture before adoption. Absent as a direct dependency. |
| Motion | [MIT](https://github.com/motiondivision/motion/blob/main/LICENSE.md) | Index React/DOM springs. A video adapter must seek per frame. Absent as a direct dependency. |
| Motion Anything | [Apache-2.0 plus attribution](https://github.com/nexu-io/motion-anything/blob/main/ATTRIBUTION.md) | Index its shipped recipes separately from reference cards. Some effects need canvas or WebGL. No local app install. |
| Open Design | [Apache-2.0](https://github.com/nexu-io/open-design/blob/main/LICENSE) | Index design-system and HTML motion templates. Test their local browser contract independently. |
| React Bits | [MIT plus Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) | Index animated type and shader components. Check each component, notices and runtime peer dependencies before reuse. |
| 21st.dev | [Component registry](https://21st.dev/) | Check individual author terms and dependencies. No catalog-wide reuse license assumed. |
| GSAP and skills | [Runtime standard license](https://gsap.com/standard-license/) and [MIT skills](https://github.com/greensock/gsap-skills/blob/main/LICENSE) | GSAP 3.15 installed and exercised for deterministic proxy timelines. Skills indexed for reference. |
| Awesome Code Video | [CC0 index](https://github.com/imjszhang/awesome-code-video/blob/main/LICENSE) | Index only. Review each linked implementation's rights independently. |
| Explain Anything | Exact project unconfirmed. [video-explainer](https://github.com/petergyang/video-explainer) is a separate candidate. | No install attributed to the ambiguous name. |

The [DeRexi template notes](../sessions/derexi-v2-template-studies/templates.md) describe the selected OpenMotion and HyperFrames source files and where the other installed libraries fit. This audit adds an index and uses existing dependencies for the proofs.
