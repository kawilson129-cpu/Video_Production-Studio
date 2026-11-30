# Openverse audio sourcing

Installed as a studio-local **hosted API adapter**, with current API schema and upstream README/MIT license retained. Running the Django/Postgres/Elasticsearch website is unnecessary for searching its public audio catalog. No account, registration, API secret or subscription was created.

```bash
node scripts/openverse.mjs search "soft whoosh" --session SESSION --license cc0 --limit 8
node scripts/openverse.mjs download RESULT-UUID --session SESSION --review-note "Publisher license checked; details…"
```

The adapter stores raw search response, query URL, retrieval time, creator, original publisher page, license/version/URL and media link inside the session. Downloads are decoded with local FFprobe, hashed, added to an asset manifest and given an attribution file. The provider's media URL can be a preview rather than the original master; retain that distinction. A full-resolution original may require a separate provider account, which the studio does not create automatically.

On this managed agent host, direct subprocess networking is restricted. Add `--plan`, execute the printed permitted curl request, then use `search … --from-file PATH` or `download … --finalize`. Normal terminals can run the one-command forms above. All outputs remain in `sessions/SESSION/audio/openverse/`.

API: `https://api.openverse.org/v1/audio/`; anonymous queries worked during setup. The observed response advertised 100 anonymous requests/minute and 1000/day; these are **observed values, not fixed studio constants**. Read response `x-ratelimit-*` and Retry-After headers and stop/back off on 429. Do not scrape or exhaustively paginate. Anonymous access is sufficient for ordinary searches; optional authenticated access is a separate user-approved setup.

Use CC0 by default, or review BY/SA requirements when selecting them. Metadata is not a guarantee: verify the original publisher page and license before using media in a final film. Record author/title/source/license and modifications, even for CC0. The current DeRexi score remains original local synthesis; the Openverse smoke-test sound is isolated in the audio verification session.

References: [official API](https://api.openverse.org/v1/), [Openverse source](https://github.com/WordPress/openverse), retained `engines/openverse/openapi.yaml`. Test: “Deep Whoosh #1” by Kinoton, publisher `https://freesound.org/people/Kinoton/sounds/351256/`; publisher page and API both identify CC0 1.0. Imported file is its openly available HQ MP3 preview. No account-gated original was downloaded.
