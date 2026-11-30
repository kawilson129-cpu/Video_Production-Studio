# Optional audio services

Local production remains the default. The first DeRexi film uses original local synthesis and has no provider charges. Installing a skill or connecting OAuth does not authorize generation charges; obtain approval for billable generations and keep outputs/provenance in the active session.

## ElevenLabs

The user added `elevenlabs/plugin` as a Codex marketplace. Initial inspection showed the plugin was not installed. The user then completed setup: a fresh CLI check confirms **ElevenLabs plugin 0.4.0 installed and enabled**, plus an enabled direct hosted MCP entry; the user reports successful OAuth login. `codex plugin add elevenlabs@elevenlabs --json` failed with `Operation not permitted` creating Codex's global plugin cache; `codex mcp login elevenlabs` also returned EPERM in this managed workspace. ElevenLabs tools are not yet exposed in the active task inventory, so live voice listing remains unverified. The connected-plugin directory search returned no ElevenLabs integration, so a native Codex connection is the available setup route.

The connection is now registered; **do not repeat setup**. For future restoration, choose one route in a normal terminal:

```bash
# Full plugin; marketplace is already registered:
codex plugin add elevenlabs@elevenlabs

# Alternatively, the direct hosted MCP route from the supplied instructions:
codex mcp add elevenlabs --url https://api.elevenlabs.io/v1/mcp
```

Complete account approval in the browser when prompted. If a server is registered but needs sign-in, run `codex mcp login elevenlabs`. Return to the studio/new turn and request “List my ElevenLabs voices.” Listing is the read-only verification; no voices have been listed or generation invoked here. The official plugin snapshot uses a regional `api.us.elevenlabs.io` MCP endpoint; use the provider's installer/config rather than editing that internally. Do not install both routes unless duplicate tool exposure is intentional.

Twelve current official general skills are installed into the studio using the official Skills CLI's local-source copy mode: agents, dubbing, music, onboarding, realtime, setup-api-key, sound-effects, speech-engine, speech-to-text, text-to-speech, voice-changer, voice-isolator. Two additional official plugin MCP skills, agents-platform and creative-studio, are installed. Code/SDK skills and the hosted OAuth MCP are distinct: SDK examples may require ELEVENLABS_API_KEY, while the official hosted MCP uses account OAuth. Never ask for passwords or paste private keys into chat.

Sources and installation logs: `engines/vendor/elevenlabs-skills/`, `engines/vendor/elevenlabs-plugin/`, `docs/installation/elevenlabs-*.log`. General skills license: MIT. The official plugin declares MIT for its skill payload.

## Fish Audio

The user successfully registered `fish-audio` at `https://api.fish.audio/mcp` and supplied a successful OAuth-login log. `codex mcp get fish-audio` confirms an enabled streamable HTTP entry. Fish tools are not exposed in this active tool inventory; live account/voice verification has not been performed.

The requested `npx skills add https://docs.fish.audio --skill fish-audio-api -a codex` was attempted through the installed CLI. Direct Node downloads failed in this sandbox. The official skill was fetched through the permitted download route from `https://docs.fish.audio/.well-known/agent-skills/fish-audio-api/SKILL.md`. The official CLI's Codex installation then failed because `.agents/` is protected. It is installed successfully in the studio `skills/` directory using the same official CLI's copy mode, routed from AGENTS.md. On an unrestricted host, the exact requested command can enable conventional Codex enumeration too; do not duplicate names unnecessarily.

The supplied `llms-full.txt` and the concise `llms.txt` index are saved in `reference-library/`; read the index and selected endpoints, not the entire large reference. The Fish raw API skill covers authenticated REST/WebSocket use; direct API calls need FISH_API_KEY, which is separate from the hosted MCP's OAuth. No SDK, account, key, clone or paid generation was created here. Fish's skill/docs remain provider-owned; no separate redistribution license was supplied by the docs endpoint.
