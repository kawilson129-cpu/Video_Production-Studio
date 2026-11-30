---
name: openverse-media
description: Search Openverse for openly licensed audio, music, ambience and SFX; import selected files with publisher/license provenance and attribution into a studio session.
---

Use the hosted API, not a self-hosted Openverse stack. Read `docs/openverse.md` and only needed endpoint schema sections. Run `node scripts/openverse.mjs search "QUERY" --session SLUG --license cc0`. The default is CC0; BY/SA require attribution and applicable terms. An indexed license is evidence to verify against the original publisher, not a guarantee. Do not scrape the catalog, create accounts, register API credentials or use paid services automatically.

On this restricted agent host, use `--plan`, run the generated permitted curl request, then process the raw response with `--from-file`. Select a result by UUID, inspect its publisher and license, then use `download UUID --session SLUG` (or plan/finalize). The adapter verifies an audio stream, saves SHA256/media metadata and creates attribution. Keep original file, license URL, author, source URL, retrieval context and any edits in the session manifest. Respect response rate-limit/Retry-After headers; do not hardcode historic quotas. Analyze imported audio with Earshot before selecting final cues. Current DeRexi music stays unchanged unless a revision is requested.
